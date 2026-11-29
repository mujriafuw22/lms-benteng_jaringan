/* =========================================================
   PENYIMPANAN NILAI (lokal + Google Sheets via Apps Script)
   ========================================================= */
(function () {
  const KUNCI = "bj_v1";
  const C = window.BJ_CONFIG;

  const kosong = () => ({ user: null, skor: {}, antrian: [], audit: {}, lab: null, kasus: null });

  function muat() {
    try {
      const s = JSON.parse(localStorage.getItem(KUNCI));
      return Object.assign(kosong(), s || {});
    } catch (e) { return kosong(); }
  }

  const Store = {
    s: muat(),

    simpan() {
      try { localStorage.setItem(KUNCI, JSON.stringify(this.s)); } catch (e) { /* mode privat */ }
    },

    masuk(user) { this.s.user = user; this.simpan(); },
    keluar() { this.s = kosong(); this.simpan(); },

    nilai(akt) { return this.s.skor[akt] ? this.s.skor[akt].skor : null; },

    /* Catat skor. Pre-test: hanya percobaan pertama. Lainnya: nilai terbaik. */
    catat(akt, skor, detail) {
      skor = Math.round(skor);
      const lama = this.s.skor[akt];
      const percobaan = (lama ? lama.percobaan : 0) + 1;
      if (akt === "pretest" && lama) {
        lama.percobaan = percobaan; this.simpan();
        return { skor: lama.skor, baru: false };
      }
      const terbaik = !lama || skor >= lama.skor;
      this.s.skor[akt] = terbaik
        ? { skor, waktu: Date.now(), percobaan, detail: detail || null }
        : Object.assign(lama, { percobaan });
      this.simpan();
      this.kirim({ action: "skor", aktivitas: akt, skor, percobaan, detail: detail || null });
      return { skor: this.s.skor[akt].skor, baru: terbaik };
    },

    /* ---------- API ---------- */
    aktif() { return !!(C.apiUrl && C.apiUrl.startsWith("https://")); },

    async kirim(data) {
      if (!this.aktif() || !this.s.user) return;
      const paket = Object.assign({ siswa: this.s.user, waktu: new Date().toISOString() }, data);
      this.s.antrian.push(paket); this.simpan();
      await this.kirimAntrian();
    },

    async kirimAntrian() {
      if (!this.aktif() || !this.s.antrian.length) return;
      const sisa = [];
      for (const p of this.s.antrian) {
        try {
          const r = await fetch(C.apiUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p) });
          const j = await r.json();
          if (!j.ok) sisa.push(p);
        } catch (e) { sisa.push(p); }
      }
      this.s.antrian = sisa; this.simpan();
    },

    async ambil(action, params) {
      if (!this.aktif()) throw new Error("API belum diatur");
      const q = new URLSearchParams(Object.assign({ action }, params || {}));
      const r = await fetch(C.apiUrl + "?" + q.toString());
      const j = await r.json();
      if (!j.ok) throw new Error(j.pesan || "Gagal memuat");
      return j;
    },

    async kirimLangsung(data) {
      if (!this.aktif()) throw new Error("API belum diatur");
      const r = await fetch(C.apiUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.pesan || "Gagal mengirim");
      return j;
    },

    /* Ambil pengaturan dinamis (bagian materi yang dibuka guru) */
    async sinkronPengaturan() {
      if (!this.aktif()) return;
      try {
        const j = await this.ambil("pengaturan");
        if (j.bagianTerbuka) {
          C.bagianTerbuka = Number(j.bagianTerbuka);
          localStorage.setItem("bj_bagian", String(C.bagianTerbuka));
        }
      } catch (e) {
        const c = localStorage.getItem("bj_bagian");
        if (c) C.bagianTerbuka = Number(c);
      }
    }
  };

  window.Store = Store;
})();
