/* =========================================================
   BENTENG JARINGAN · aplikasi utama (router halaman)
   ========================================================= */
(function () {
  const C = window.BJ_CONFIG, D = window.BJ_DATA, S = window.Store;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $("#app");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const BATAS_CP = 67; // lulus checkpoint = minimal 2 dari 3 benar

  /* ---------- util ---------- */
  let tTimer;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("tampil");
    clearTimeout(tTimer); tTimer = setTimeout(() => t.classList.remove("tampil"), 2800);
  }
  function render(html) { app.innerHTML = html; window.scrollTo(0, 0); }
  function ytId(url) { const m = String(url || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; }
  function acak(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function modal(html) {
    const bg = document.createElement("div"); bg.className = "modal-bg";
    bg.innerHTML = `<div class="modal">${html}</div>`;
    bg.addEventListener("click", (e) => { if (e.target === bg || e.target.closest("[data-tutup]")) bg.remove(); });
    document.body.appendChild(bg); return bg;
  }

  /* ---------- status belajar ---------- */
  const AKT = [
    ["pretest", "Pre-test"], ["cp1", "Checkpoint Bagian 1"], ["cp2", "Checkpoint Bagian 2"], ["cp3", "Checkpoint Bagian 3"],
    ["cp4", "Checkpoint Bagian 4"], ["cp5", "Checkpoint Bagian 5"], ["lab", "Lab Simulasi Router"], ["kuis", "Kuis Luruskan Pemahaman"],
    ["sandi", "Tantangan Sandi"], ["kasus", "Studi Kasus Warkop"], ["audit", "Audit Wi-Fi Rumah"], ["posttest", "Post-test"], ["angket", "Angket"]
  ];
  const selesai = (akt) => {
    const n = S.nilai(akt);
    if (n == null) return false;
    return akt.startsWith("cp") ? n >= BATAS_CP : true;
  };
  const cpLulus = (id) => selesai("cp" + id);
  const bagianTerbuka = (id) => id <= C.bagianTerbuka && (!C.kunciBerurutan || id === 1 || cpLulus(id - 1));
  const persenSelesai = () => Math.round(AKT.filter(([a]) => selesai(a)).length / AKT.length * 100);

  /* ---------- navigasi ---------- */
  const NAV = [
    { sec: "Belajar" },
    { h: "#/", ik: "🏰", t: "Beranda & Peta Belajar" },
    { h: "#/pretest", ik: "🧭", t: "Pre-test", akt: "pretest" },
    { h: "#/materi", ik: "📚", t: "Ruang Materi" },
    { h: "#/glosarium", ik: "🔤", t: "Glosarium" },
    { sec: "Praktik" },
    { h: "#/lab", ik: "🛜", t: "Lab Simulasi Router", akt: "lab" },
    { h: "#/kuis", ik: "🎯", t: "Luruskan Pemahaman", akt: "kuis" },
    { h: "#/sandi", ik: "🔐", t: "Tantangan Sandi", akt: "sandi" },
    { sec: "Penerapan" },
    { h: "#/kasus", ik: "☕", t: "Studi Kasus Warkop", akt: "kasus" },
    { h: "#/audit", ik: "🏠", t: "Audit Wi-Fi Rumah", akt: "audit" },
    { h: "#/forum", ik: "💬", t: "Forum Diskusi" },
    { sec: "Evaluasi" },
    { h: "#/posttest", ik: "🏁", t: "Post-test", akt: "posttest" },
    { h: "#/angket", ik: "📝", t: "Angket", akt: "angket" },
    { h: "#/rapor", ik: "📊", t: "Rapor Saya" },
    { h: "#/peringkat", ik: "🏆", t: "Papan Peringkat" },
    { sec: "Guru" },
    { h: "#/guru", ik: "🧑‍🏫", t: "Rekap Nilai Guru" }
  ];
  const BOTTOM = [
    { h: "#/", ik: "🏰", t: "Beranda" }, { h: "#/materi", ik: "📚", t: "Materi" }, { h: "#/lab", ik: "🛜", t: "Lab" },
    { h: "#/kuis", ik: "🎯", t: "Kuis" }, { h: "#/kasus", ik: "☕", t: "Kasus" }
  ];

  function gambarNav() {
    const cur = "#/" + (location.hash.replace(/^#\/?/, "").split("/")[0] || "");
    $("#nav").innerHTML = NAV.map((n) => n.sec
      ? `<div class="nav-sec">${n.sec}</div>`
      : `<a class="nav-link ${n.h === cur ? "aktif" : ""}" href="${n.h}"><span class="ik">${n.ik}</span>${n.t}${n.akt && selesai(n.akt) ? '<span class="st">✓</span>' : ""}</a>`).join("");
    $("#bottomnav").innerHTML = BOTTOM.map((n) => `<a href="${n.h}" class="${n.h === cur ? "aktif" : ""}"><span class="ik">${n.ik}</span>${n.t}</a>`).join("");
    const u = S.s.user;
    $("#userChip").innerHTML = u
      ? `<span class="nm"><b>${esc(u.nama.split(" ")[0])}</b><small>${esc(u.kelas)} · ${persenSelesai()}%</small></span><a href="#/rapor" class="avatar" title="Rapor saya" style="text-decoration:none">${esc(u.nama.trim()[0] || "?").toUpperCase()}</a>`
      : "";
    $("#sidebarFoot").innerHTML = `${esc(C.mapel)}<br>${esc(C.guru)}<br>${S.aktif() ? "🟢 Nilai tersinkron ke Google Sheets" : "⚪ Mode lokal (nilai di perangkat ini)"}`;
  }

  /* =========================================================
     HALAMAN: MASUK
     ========================================================= */
  function halMasuk() {
    render(`
      <div class="hero"><div class="eyebrow" style="color:#2dd4bf">${esc(C.mapel)}</div>
        <h1>Selamat datang di ${esc(C.namaKarya)}</h1>
        <p>${esc(C.subjudul)} · ${esc(C.sekolah)}. Pelajari cara kerja keamanan jaringan, coba amankan router sendiri, dan luruskan pemahaman yang keliru.</p></div>
      <div class="card" style="max-width:520px">
        <h2>Masuk kelas</h2>
        <p class="muted small">Tulis nama lengkap sesuai daftar hadir agar nilai tercatat dengan benar.</p>
        <form id="fMasuk">
          <div class="field"><label for="nama">Nama lengkap</label><input id="nama" type="text" required maxlength="60" autocomplete="name"></div>
          <div class="grid g2" style="gap:12px">
            <div class="field"><label for="kelas">Kelas</label><select id="kelas" required><option value="">Pilih kelas</option>${C.daftarKelas.map((k) => `<option>${esc(k)}</option>`).join("")}</select></div>
            <div class="field"><label for="absen">No. absen</label><input id="absen" type="number" min="1" max="60" required></div>
          </div>
          <button class="btn amber" type="submit">Masuk ke Benteng →</button>
        </form>
      </div>`);
    $("#fMasuk").addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = $("#nama").value.trim().replace(/\s+/g, " ");
      if (nama.length < 3) return toast("Nama terlalu pendek.");
      S.masuk({ nama, kelas: $("#kelas").value, absen: String(Number($("#absen").value)) });
      S.kirim({ action: "masuk", aktivitas: "masuk", skor: 0 });
      toast("Halo, " + nama.split(" ")[0] + "!");
      location.hash = "#/"; rute();
    });
  }

  /* =========================================================
     HALAMAN: BERANDA & PETA BELAJAR
     ========================================================= */
  function statusPeta(no) {
    const map = { 1: true, 2: selesai("pretest"), 3: [1, 2, 3, 4, 5].every(cpLulus), 4: selesai("lab"), 5: selesai("kuis") && selesai("sandi"), 6: selesai("kasus") && selesai("audit"), 7: selesai("posttest") && selesai("angket") };
    return map[no];
  }
  function beranda() {
    const u = S.s.user, p = persenSelesai();
    const tautan = [
      C.tautan.bahanAjarPdf && `<a class="btn ghost kecil" target="_blank" rel="noopener" href="${esc(C.tautan.bahanAjarPdf)}">📄 Bahan ajar (PDF)</a>`,
      C.tautan.googleClassroom && `<a class="btn ghost kecil" target="_blank" rel="noopener" href="${esc(C.tautan.googleClassroom)}">🎓 Google Classroom</a>`,
      C.tautan.blooket && `<a class="btn ghost kecil" target="_blank" rel="noopener" href="${esc(C.tautan.blooket)}">🎮 Kuis Blooket</a>`
    ].filter(Boolean).join("");
    const lanjut = !selesai("pretest") ? "#/pretest" : ([1, 2, 3, 4, 5].find((i) => !cpLulus(i)) ? "#/materi/" + [1, 2, 3, 4, 5].find((i) => !cpLulus(i)) : !selesai("lab") ? "#/lab" : !selesai("kuis") ? "#/kuis" : !selesai("kasus") ? "#/kasus" : !selesai("posttest") ? "#/posttest" : "#/rapor");
    render(`
      <div class="hero">
        <div class="eyebrow" style="color:#2dd4bf">${esc(u.kelas)} · ${esc(C.tahunAjaran)}</div>
        <h1>Halo, ${esc(u.nama.split(" ")[0])}. Siap membangun benteng?</h1>
        <p>Kamu akan belajar bagaimana data dilindungi saat berpindah lewat Wi-Fi dan kabel, lalu mempraktikkannya di router simulasi.</p>
        <div class="stat-row">
          <div class="stat"><b>${p}%</b><small>perjalanan selesai</small></div>
          <div class="stat"><b>${S.nilai("pretest") ?? "–"}</b><small>skor pre-test</small></div>
          <div class="stat"><b>${S.nilai("posttest") ?? "–"}</b><small>skor post-test</small></div>
        </div>
        <div class="btn-row"><a class="btn amber" href="${lanjut}">Lanjutkan belajar →</a></div>
      </div>
      <div class="grid g2">
        <div class="card">
          <div class="eyebrow">Peta belajar</div><h2>Jalur kamu</h2>
          <div class="progress" style="margin-bottom:14px"><i style="width:${p}%"></i></div>
          <div class="peta">${D.peta.map((s) => `<a class="peta-item ${statusPeta(s.no) ? "selesai" : ""}" href="${s.link}"><span class="peta-no">${statusPeta(s.no) ? "✓" : s.no}</span><span><b>${s.judul}</b><small>${s.ket}</small></span></a>`).join("")}</div>
        </div>
        <div>
          <div class="card">
            <div class="eyebrow">Tujuan pembelajaran · TP 2.5</div><h2>Setelah belajar di sini, kamu mampu…</h2>
            <ol class="langkah">
              <li>Menjelaskan tujuan keamanan jaringan (C-I-A) dan mengidentifikasi ancaman umum.</li>
              <li>Membedakan peran enkripsi, autentikasi, dan firewall.</li>
              <li>Menerapkan konfigurasi keamanan Wi-Fi melalui simulasi panel router.</li>
              <li>Menganalisis risiko dan merekomendasikan pengamanan pada studi kasus nyata.</li>
            </ol>
          </div>
          <div class="card">
            <h3 style="margin-top:0">Cara memakai LMS ini</h3>
            <ul class="cek small">
              <li>Kerjakan pre-test sekali saja dengan jujur. Hasilnya tidak memengaruhi nilai rapor.</li>
              <li>Bagian materi terbuka bertahap. Lulus checkpoint (minimal 2 dari 3 benar) untuk membuka bagian berikutnya.</li>
              <li>Semua aktivitas bisa diulang; nilai terbaik yang dicatat.</li>
              <li>${S.aktif() ? "Nilai otomatis terkirim ke guru." : "Nilai tersimpan di perangkat ini. Pakai perangkat yang sama setiap belajar."}</li>
            </ul>
            ${tautan ? `<div class="btn-row">${tautan}</div>` : ""}
          </div>
        </div>
      </div>`);
  }

  /* =========================================================
     HALAMAN: PRE-TEST & POST-TEST (diagnostik dua tingkat)
     ========================================================= */
  const KODE = { P: ["Paham", "ok"], K: ["Benar tapi ragu", "wait"], B: ["Belum paham", ""], M: ["Miskonsepsi", "no"] };

  function syaratPost() {
    if (!selesai("pretest")) return "Kerjakan pre-test terlebih dahulu.";
    const belum = [1, 2, 3, 4, 5].filter((i) => !cpLulus(i));
    if (C.kunciBerurutan && belum.length) return "Selesaikan checkpoint bagian " + belum.join(", ") + " di Ruang Materi.";
    return null;
  }

  function halTes(jenis) {
    const pre = jenis === "pretest";
    const judul = pre ? "Pre-test Diagnostik" : "Post-test";
    if (pre && S.s.skor.pretest) return hasilTes(jenis, S.s.skor.pretest);
    if (!pre) {
      const sy = syaratPost();
      if (sy) return render(`<div class="card"><div class="eyebrow">Post-test</div><h2>🔒 Belum terbuka</h2><p>${sy}</p><a class="btn" href="#/materi">Ke Ruang Materi</a></div>`);
    }
    const soal = D.tes.map((q, i) => Object.assign({ i }, q));
    const jaw = Array(soal.length).fill(null), yk = Array(soal.length).fill(null);
    render(`
      <div class="card"><div class="eyebrow">${pre ? "Langkah 2 · dikerjakan sekali" : "Langkah 7 · bisa diulang, nilai terbaik dicatat"}</div>
        <h1>${judul}</h1>
        <p>${pre ? "Pre-test ini memotret pemahaman awalmu, <b>bukan untuk nilai rapor</b>. Jawab sejujurnya tanpa membuka sumber lain." : "Kerjakan untuk mengukur kemajuanmu dibanding pre-test."} Setiap soal punya dua bagian: <b>jawaban</b> dan <b>seberapa yakin</b> kamu.</p>
        <div class="progress"><i id="prog" style="width:0%"></i></div><p class="small muted" id="progTxt" style="margin-top:6px">0 dari ${soal.length} soal lengkap</p>
      </div>
      <div id="daftarSoal">${soal.map((q, n) => {
        const opsi = q.jenis === "bs" ? ["Benar", "Salah"] : q.o;
        return `<div class="soal" data-i="${n}"><div class="no">SOAL ${n + 1}${q.jenis === "bs" ? " · BENAR/SALAH" : ""}</div><div class="tanya">${esc(q.t)}</div>
          <div class="opsi ${q.jenis === "bs" ? "bs" : ""}">${opsi.map((o, j) => `<button type="button" data-j="${j}">${String.fromCharCode(65 + j)}. ${esc(o)}</button>`).join("")}</div>
          <div class="yakin">Seberapa yakin? <button type="button" data-y="1">Yakin</button><button type="button" data-y="0">Ragu-ragu</button></div></div>`;
      }).join("")}</div>
      <div class="btn-row"><button class="btn amber" id="kumpul">Kumpulkan jawaban</button></div>`);

    const perbarui = () => {
      const lengkap = jaw.filter((x, i) => x != null && yk[i] != null).length;
      $("#prog").style.width = (lengkap / soal.length * 100) + "%";
      $("#progTxt").textContent = `${lengkap} dari ${soal.length} soal lengkap`;
    };
    $$(".soal").forEach((el) => {
      const i = +el.dataset.i;
      $$(".opsi button", el).forEach((b) => b.addEventListener("click", () => { jaw[i] = +b.dataset.j; $$(".opsi button", el).forEach((x) => x.classList.toggle("pilih", x === b)); perbarui(); }));
      $$(".yakin button", el).forEach((b) => b.addEventListener("click", () => { yk[i] = +b.dataset.y; $$(".yakin button", el).forEach((x) => x.classList.toggle("pilih", x === b)); perbarui(); }));
    });
    $("#kumpul").addEventListener("click", () => {
      const kurang = soal.map((q, i) => (jaw[i] == null || yk[i] == null) ? i + 1 : null).filter(Boolean);
      if (kurang.length) return toast("Lengkapi soal nomor " + kurang.slice(0, 6).join(", ") + (kurang.length > 6 ? "…" : ""));
      if (!confirm("Kumpulkan jawaban sekarang?")) return;
      let benar = 0; let kode = "";
      soal.forEach((q, i) => {
        const kunci = q.jenis === "bs" ? (q.k ? 0 : 1) : q.k;
        const ok = jaw[i] === kunci; if (ok) benar++;
        kode += ok ? (yk[i] ? "P" : "K") : (yk[i] ? "M" : "B");
      });
      const skor = benar / soal.length * 100;
      S.catat(jenis, skor, { kode, jaw: jaw.join("") });
      gambarNav();
      hasilTes(jenis, S.s.skor[jenis]);
    });
  }

  function hasilTes(jenis, rec) {
    const pre = jenis === "pretest";
    const kode = (rec.detail && rec.detail.kode) || "";
    const jaw = (rec.detail && rec.detail.jaw) || "";
    const hit = { P: 0, K: 0, B: 0, M: 0 }; kode.split("").forEach((k) => hit[k]++);
    const salahPerBagian = {};
    kode.split("").forEach((k, i) => { if (k === "B" || k === "M") { const b = D.tes[i].b; salahPerBagian[b] = (salahPerBagian[b] || 0) + 1; } });
    const bagianLemah = Object.keys(salahPerBagian).map(Number).sort((a, b) => salahPerBagian[b] - salahPerBagian[a]);
    const tuntas = rec.skor >= C.kkm;
    const preS = S.nilai("pretest");

    let tambahan = "";
    if (pre) {
      tambahan = `<div class="card"><h3 style="margin-top:0">Fokus belajarmu</h3>
        ${bagianLemah.length ? `<p>Perhatikan khusus bagian berikut saat belajar di Ruang Materi:</p><ul class="cek">${bagianLemah.map((b) => `<li><a href="#/materi/${b}">Bagian ${b}: ${esc(D.materi[b - 1].judul)}</a></li>`).join("")}</ul>` : "<p>Pemahaman awalmu sudah sangat baik. Tetap ikuti semua bagian untuk memperdalam.</p>"}
        <p class="small muted">Kunci jawaban pre-test tidak ditampilkan agar post-test nanti benar-benar mengukur kemajuanmu.</p>
        <div class="btn-row"><a class="btn amber" href="#/materi">Mulai Ruang Materi →</a></div></div>`;
    } else {
      const gain = preS != null ? rec.skor - preS : null;
      const pembahasan = D.tes.map((q, i) => {
        const k = kode[i]; const opsi = q.jenis === "bs" ? ["Benar", "Salah"] : q.o; const kunci = q.jenis === "bs" ? (q.k ? 0 : 1) : q.k;
        const pilih = jaw[i] != null && jaw[i] !== "" ? opsi[+jaw[i]] : "-";
        return `<div class="soal"><div class="no">SOAL ${i + 1} <span class="badge ${KODE[k] ? KODE[k][1] : ""}">${KODE[k] ? KODE[k][0] : ""}</span></div><div class="tanya">${esc(q.t)}</div>
          <div class="small">Jawabanmu: <b>${esc(pilih)}</b> · Kunci: <b>${esc(opsi[kunci])}</b></div><div class="pembahasan">${esc(q.p)}</div></div>`;
      }).join("");
      tambahan = `
        ${gain != null ? `<div class="card"><h3 style="margin-top:0">Kemajuanmu</h3><p>Pre-test <b>${preS}</b> → Post-test <b>${rec.skor}</b> · <b style="color:${gain >= 0 ? "var(--teal)" : "var(--red)"}">${gain >= 0 ? "+" : ""}${gain} poin</b></p></div>` : ""}
        <div class="card">${tuntas
          ? `<div class="kotak sukses"><b>Tuntas! 🎉 Saatnya pengayaan.</b><br>Benteng berikutnya ada di akunmu sendiri: pelajari <b>manajer kata sandi</b> (satu kata sandi utama untuk menyimpan banyak kata sandi unik), aktifkan <b>autentikasi dua langkah</b> di akun Google/Instagram, dan periksa fitur keamanan <b>dompet digital</b> (PIN, notifikasi transaksi, batas transaksi). Tantang dirimu menyelesaikan semua level <a href="#/sandi">Tantangan Sandi</a>.</div>`
          : `<div class="kotak ingat"><b>Belum tuntas (KKM ${C.kkm}). Ikuti remedial:</b><ol style="margin:6px 0 0">${(bagianLemah.length ? bagianLemah : [1, 2, 3, 4, 5]).map((b) => `<li>Pelajari ulang <a href="#/materi/${b}">Bagian ${b}: ${esc(D.materi[b - 1].judul)}</a></li>`).join("")}<li>Kerjakan ulang <a href="#/kuis">Kuis Luruskan Pemahaman</a></li><li>Kerjakan post-test lagi</li></ol></div>`}
          ${!selesai("angket") ? `<a class="btn teal" href="#/angket">Isi angket kebermanfaatan →</a>` : ""}
        </div>
        <h3>Pembahasan</h3>${pembahasan}
        <div class="btn-row"><button class="btn ghost" id="ulangPost">Kerjakan ulang post-test</button></div>`;
    }

    render(`
      <div class="card"><div class="eyebrow">${pre ? "Hasil pre-test" : "Hasil post-test"}</div>
        <div class="ringkas-hasil"><div class="skor-besar">${rec.skor}<small>/100</small></div>
          <div>${pre ? "" : `<span class="badge ${tuntas ? "ok" : "no"}">${tuntas ? "Tuntas" : "Belum tuntas"}</span>`}
            <p class="small muted" style="margin:6px 0 0">Kode diagnostik dari jawaban + keyakinanmu:</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${Object.keys(KODE).map((k) => `<span class="badge ${KODE[k][1]}">${KODE[k][0]}: ${hit[k]}</span>`).join("")}</div>
          </div></div>
        ${hit.M ? `<div class="kotak miskonsepsi small"><b>${hit.M} soal terindikasi miskonsepsi</b>: kamu menjawab salah padahal yakin. Bagian inilah yang paling penting diluruskan.</div>` : ""}
      </div>${tambahan}`);
    const u = $("#ulangPost"); if (u) u.addEventListener("click", () => { halTesBaru("posttest"); });
  }
  function halTesBaru(j) { halTes(j); }

  /* =========================================================
     HALAMAN: RUANG MATERI
     ========================================================= */
  function halMateriDaftar() {
    render(`
      <div class="card"><div class="eyebrow">Langkah 3</div><h1>Ruang Materi "Benteng Jaringan"</h1>
        <p>Lima bagian, masing-masing berisi bacaan, video, dan checkpoint. ${C.kunciBerurutan ? "Lulus checkpoint untuk membuka bagian berikutnya." : ""}</p>
        ${C.tautan.bahanAjarPdf ? `<a class="btn ghost kecil" target="_blank" rel="noopener" href="${esc(C.tautan.bahanAjarPdf)}">📄 Unduh bahan ajar PDF</a>` : ""}
      </div>
      <div class="grid g2">${D.materi.map((m) => {
        const buka = bagianTerbuka(m.id), n = S.nilai("cp" + m.id), lulus = cpLulus(m.id);
        const ket = m.id > C.bagianTerbuka ? "Belum dibuka guru" : !buka ? "Lulus checkpoint sebelumnya dulu" : lulus ? "Checkpoint lulus" : n != null ? "Checkpoint belum lulus" : "Siap dipelajari";
        return `<a class="card materi-card ${buka ? "" : "terkunci"}" href="#/materi/${m.id}"><span class="nomor">${buka ? m.id : "🔒"}</span>
          <span><span class="badge">${m.tp}</span> <span class="badge ${lulus ? "ok" : n != null ? "no" : ""}">${ket}${n != null ? " · " + n : ""}</span>
          <h3 style="margin:6px 0 2px">${esc(m.judul)}</h3><span class="muted small">${esc(m.ringkas)}</span></span></a>`;
      }).join("")}</div>
      <div class="card"><h3 style="margin-top:0">🔤 Bingung istilah?</h3><p class="muted">Buka <a href="#/glosarium">Glosarium</a> berisi ${D.glosarium.length} istilah keamanan jaringan.</p></div>`);
  }

  function halMateri(id) {
    const m = D.materi[id - 1];
    if (!m) return halMateriDaftar();
    if (!bagianTerbuka(id)) return render(`<div class="card"><h2>🔒 Bagian ${id} belum terbuka</h2><p>${id > C.bagianTerbuka ? "Guru belum membuka bagian ini." : "Lulus checkpoint bagian " + (id - 1) + " terlebih dahulu."}</p><a class="btn" href="#/materi">Kembali</a></div>`);
    const vid = ytId(C.video[id]);
    render(`
      <div class="card"><div class="eyebrow">Bagian ${id} dari 5 · ${m.tp}</div><h1>${esc(m.judul)}</h1>
        ${vid ? `<div class="video-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${vid}" title="Video bagian ${id}" allowfullscreen loading="lazy"></iframe></div>` : `<div class="video-kosong">🎬 Video penjelasan bagian ini akan ditambahkan guru.</div>`}
        <div class="isi-materi">${m.isi}</div>
      </div>
      <div class="card"><div class="eyebrow">Tugas pendukung</div><h3 style="margin-top:0">🗺️ Peta konsep</h3>
        <p class="small">Buat peta konsep bagian ini di buku atau Canva (minimal 6 istilah yang saling terhubung), lalu unggah fotonya ${C.tautan.googleClassroom ? `ke <a target="_blank" rel="noopener" href="${esc(C.tautan.googleClassroom)}">Google Classroom</a>` : "ke Google Classroom"}.</p></div>
      <div class="card" id="cp"></div>
      <div class="btn-row" style="justify-content:space-between">
        ${id > 1 ? `<a class="btn ghost" href="#/materi/${id - 1}">← Bagian ${id - 1}</a>` : `<a class="btn ghost" href="#/materi">← Daftar bagian</a>`}
        ${id < 5 ? `<a class="btn" id="lanjut" href="#/materi/${id + 1}">Bagian ${id + 1} →</a>` : `<a class="btn" href="#/lab">Ke Lab Simulasi →</a>`}
      </div>`);
    checkpoint(id);
  }

  function checkpoint(id) {
    const m = D.materi[id - 1], el = $("#cp");
    const jaw = Array(m.checkpoint.length).fill(null);
    const n = S.nilai("cp" + id);
    el.innerHTML = `<div class="eyebrow">Checkpoint pemahaman</div><h2>Cek dulu, yuk</h2>
      <p class="small muted">Jawab ${m.checkpoint.length} soal. Lulus bila minimal 2 benar.${n != null ? ` Nilai terbaikmu: <b>${n}</b>.` : ""}</p>
      ${m.checkpoint.map((q, i) => `<div class="soal" data-i="${i}"><div class="no">SOAL ${i + 1}</div><div class="tanya">${esc(q.t)}</div>
        <div class="opsi">${q.o.map((o, j) => `<button type="button" data-j="${j}">${String.fromCharCode(65 + j)}. ${esc(o)}</button>`).join("")}</div><div class="pb"></div></div>`).join("")}
      <button class="btn amber" id="periksa">Periksa jawaban</button><div id="hasilCp"></div>`;
    $$(".soal", el).forEach((s) => {
      const i = +s.dataset.i;
      $$(".opsi button", s).forEach((b) => b.addEventListener("click", () => { if (b.disabled) return; jaw[i] = +b.dataset.j; $$(".opsi button", s).forEach((x) => x.classList.toggle("pilih", x === b)); }));
    });
    $("#periksa").addEventListener("click", () => {
      if (jaw.includes(null)) return toast("Jawab semua soal checkpoint dulu.");
      let benar = 0;
      $$(".soal", el).forEach((s) => {
        const i = +s.dataset.i, q = m.checkpoint[i], ok = jaw[i] === q.k; if (ok) benar++;
        $$(".opsi button", s).forEach((b) => { b.disabled = true; const j = +b.dataset.j; if (j === q.k) b.classList.add("benar"); else if (j === jaw[i]) b.classList.add("salah"); });
        $(".pb", s).innerHTML = `<div class="pembahasan">${ok ? "✅" : "❌"} ${esc(q.p)}</div>`;
      });
      const skor = benar / m.checkpoint.length * 100;
      S.catat("cp" + id, skor, { benar });
      gambarNav();
      const lulus = skor >= BATAS_CP;
      $("#periksa").remove();
      $("#hasilCp").innerHTML = `<div class="kotak ${lulus ? "sukses" : "ingat"}"><b>${benar} dari ${m.checkpoint.length} benar.</b> ${lulus ? (id < 5 ? (id + 1 <= C.bagianTerbuka ? "Bagian " + (id + 1) + " sekarang terbuka." : "Bagian berikutnya akan dibuka guru.") : "Semua bagian selesai! Lanjut ke Lab Simulasi Router.") : "Baca ulang bagian yang keliru lalu coba lagi."}</div>
        <button class="btn ghost kecil" id="ulangCp">Ulangi checkpoint</button>`;
      $("#ulangCp").addEventListener("click", () => checkpoint(id));
    });
  }

  /* =========================================================
     HALAMAN: GLOSARIUM
     ========================================================= */
  function halGlosarium() {
    render(`<div class="card"><div class="eyebrow">Ruang Materi</div><h1>Glosarium</h1>
      <input type="text" id="cari" placeholder="Cari istilah, misalnya: WPS, enkripsi…" style="margin:8px 0 16px">
      <div class="tabel-wrap"><table class="tabel"><thead><tr><th style="width:32%">Istilah</th><th>Arti</th></tr></thead><tbody id="gl"></tbody></table></div></div>`);
    const isi = (f) => {
      const k = f.toLowerCase();
      $("#gl").innerHTML = D.glosarium.filter(([a, b]) => !k || a.toLowerCase().includes(k) || b.toLowerCase().includes(k)).map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join("") || `<tr><td colspan="2" class="muted">Tidak ditemukan.</td></tr>`;
    };
    isi(""); $("#cari").addEventListener("input", (e) => isi(e.target.value));
  }

  /* =========================================================
     HALAMAN: KUIS LURUSKAN PEMAHAMAN (B/S + alasan)
     ========================================================= */
  function halKuis() {
    const items = acak(D.miskonsepsi);
    let idx = 0, poin = 0; const log = [];
    const n = S.nilai("kuis");
    const intro = () => render(`
      <div class="card"><div class="eyebrow">Langkah 5</div><h1>🎯 Luruskan Pemahaman</h1>
        <p>${items.length} pernyataan yang sering dipercaya banyak orang. Tentukan <b>Benar</b> atau <b>Salah</b>, lalu pilih <b>alasan</b> yang tepat. Nilai penuh hanya bila jawaban dan alasannya sama-sama tepat.</p>
        <ul class="cek small"><li>Jawaban + alasan tepat: 10 poin</li><li>Jawaban tepat, alasan keliru: 5 poin</li></ul>
        ${n != null ? `<p>Nilai terbaikmu: <b>${n}</b></p>` : ""}
        <div class="btn-row"><button class="btn amber" id="mulai">Mulai kuis</button>${C.tautan.blooket ? `<a class="btn ghost" target="_blank" rel="noopener" href="${esc(C.tautan.blooket)}">🎮 Main versi Blooket</a>` : ""}<a class="btn ghost" href="#/sandi">🔐 Tantangan Sandi</a></div>
      </div>`);
    const intro2 = () => { intro(); $("#mulai").addEventListener("click", tampil); };
    function tampil() {
      const q = items[idx]; let bs = null, al = null;
      render(`<div class="card">
        <div class="eyebrow">Pernyataan ${idx + 1} dari ${items.length} · ${poin} poin</div>
        <div class="progress" style="margin-bottom:16px"><i style="width:${idx / items.length * 100}%"></i></div>
        <h2>"${esc(q.t)}"</h2>
        <p class="small muted">Tingkat 1 · Menurutmu pernyataan ini…</p>
        <div class="opsi bs" id="t1"><button data-v="1">✅ Benar</button><button data-v="0">❌ Salah</button></div>
        <p class="small muted" style="margin-top:16px">Tingkat 2 · Alasanmu…</p>
        <div class="opsi" id="t2">${q.a.map((a, j) => `<button data-j="${j}">${String.fromCharCode(65 + j)}. ${esc(a)}</button>`).join("")}</div>
        <div id="fb"></div>
        <div class="btn-row"><button class="btn amber" id="cek" disabled>Kunci jawaban</button></div></div>`);
      const siap = () => { $("#cek").disabled = bs == null || al == null; };
      $$("#t1 button").forEach((b) => b.addEventListener("click", () => { if (b.disabled) return; bs = b.dataset.v === "1"; $$("#t1 button").forEach((x) => x.classList.toggle("pilih", x === b)); siap(); }));
      $$("#t2 button").forEach((b) => b.addEventListener("click", () => { if (b.disabled) return; al = +b.dataset.j; $$("#t2 button").forEach((x) => x.classList.toggle("pilih", x === b)); siap(); }));
      $("#cek").addEventListener("click", function () {
        if (this.dataset.next) { idx++; return idx < items.length ? tampil() : akhir(); }
        const ok1 = bs === q.k, ok2 = al === q.ak;
        const dapat = ok1 && ok2 ? 10 : ok1 ? 5 : 0; poin += dapat; log.push(dapat);
        $$("#t1 button").forEach((b) => { b.disabled = true; const v = b.dataset.v === "1"; if (v === q.k) b.classList.add("benar"); else if (v === bs) b.classList.add("salah"); });
        $$("#t2 button").forEach((b) => { b.disabled = true; const j = +b.dataset.j; if (j === q.ak) b.classList.add("benar"); else if (j === al) b.classList.add("salah"); });
        $("#fb").innerHTML = `<div class="kotak ${dapat === 10 ? "sukses" : dapat ? "ingat" : "miskonsepsi"}"><b>+${dapat} poin.</b> Pernyataan ini <b>${q.k ? "BENAR" : "SALAH"}</b>. ${esc(q.a[q.ak])}.</div>`;
        this.textContent = idx < items.length - 1 ? "Pernyataan berikutnya →" : "Lihat hasil"; this.dataset.next = "1";
      });
    }
    function akhir() {
      const skor = poin / (items.length * 10) * 100;
      const r = S.catat("kuis", skor, { poin, log: log.join(",") }); gambarNav();
      render(`<div class="card"><div class="eyebrow">Hasil kuis</div><div class="ringkas-hasil"><div class="skor-besar">${Math.round(skor)}<small>/100</small></div>
        <div><p style="margin:0">${poin} poin dari ${items.length * 10}. ${r.baru ? "Nilai terbaik baru tercatat!" : "Nilai terbaikmu tetap " + r.skor + "."}</p></div></div>
        <p class="muted small" style="margin-top:12px">Tips: miskonsepsi paling sering muncul pada Wi-Fi bersandi, SSID tersembunyi, dan jaringan kabel. Ulangi sampai alasanmu tepat semua.</p>
        <div class="btn-row"><button class="btn" id="lagi">Ulangi kuis</button><a class="btn amber" href="#/sandi">Lanjut Tantangan Sandi →</a></div></div>`);
      $("#lagi").addEventListener("click", halKuis);
    }
    intro2();
  }

  /* =========================================================
     HALAMAN: TANTANGAN SANDI GESER
     ========================================================= */
  const geser = (txt, k) => txt.replace(/[A-Z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65));
  function halSandi(lvl) {
    const lulus = S.s.sandiLulus || (S.s.sandiLulus = []);
    lvl = lvl == null ? Math.min(lulus.length, D.sandi.length - 1) : lvl;
    const L = D.sandi[lvl], cipher = geser(L.plain, L.geser);
    const soalTeks = L.mode === "dekripsi" ? cipher : L.plain;
    let coba = 0;
    render(`
      <div class="card"><div class="eyebrow">Langkah 5 · Tantangan</div><h1>🔐 Tantangan Sandi Geser</h1>
        <p class="small">Sandi geser (Caesar) menggeser setiap huruf sejauh <i>k</i> langkah di alfabet. Kuncinya adalah angka <i>k</i>.</p>
        <div class="level-row">${D.sandi.map((x, i) => `<button data-l="${i}" class="${i === lvl ? "aktif" : ""} ${lulus.includes(i) ? "lulus" : ""}">${lulus.includes(i) ? "✓ " : ""}Level ${i + 1}</button>`).join("")}</div>
        <span class="badge ${L.mode === "dekripsi" ? "wait" : "ok"}">${L.mode === "dekripsi" ? "Dekripsi" : "Enkripsi"}</span> <span class="badge">${L.kunciDiketahui ? "Kunci diketahui" : "Kunci rahasia"}</span>
        <p style="margin-top:10px"><b>${L.mode === "dekripsi" ? "Pesan tersandi:" : "Pesan asli:"}</b></p>
        <div class="cipher">${soalTeks}</div>
        <p class="small muted" style="margin-top:10px">💡 ${esc(L.petunjuk)}</p>
      </div>
      <div class="card"><h3 style="margin-top:0">Alat bantu: roda geser</h3>
        <label for="k">Geseran: <b id="kv">0</b></label><input type="range" id="k" min="0" max="25" value="0">
        <div class="roda" id="roda"></div>
        ${!L.kunciDiketahui ? `<p class="small" style="margin-bottom:4px">Hasil dekripsi dengan geseran ini:</p><div class="cipher hasil" id="pratinjau">${cipher}</div><p class="small muted" id="nCoba">Geseran dicoba: 0 dari 25</p>` : ""}
      </div>
      <div class="card"><label for="jwb">Jawabanmu (${L.mode === "dekripsi" ? "pesan asli" : "pesan tersandi"})</label>
        <input type="text" id="jwb" autocomplete="off" style="text-transform:uppercase;font-family:ui-monospace,Menlo,monospace;letter-spacing:.1em">
        <div class="btn-row"><button class="btn amber" id="cekS">Periksa</button></div><div id="fbS"></div>
      </div>
      <div class="card"><h3 style="margin-top:0">Renungkan</h3><p class="small">Sandi geser hanya punya <b>25 kunci</b>, jadi komputer bisa mencoba semuanya dalam sekejap. Enkripsi AES-128 yang dipakai WPA2/WPA3 memiliki sekitar <b>3,4 × 10<sup>38</sup></b> kemungkinan kunci. Bila sebuah komputer mencoba satu triliun kunci per detik, waktu yang dibutuhkan jauh melampaui umur alam semesta. Inilah alasan enkripsi modern aman, asalkan <b>kata sandinya</b> tidak mudah ditebak.</p>
        <p class="small muted">Nilai tantangan: ${lulus.length} dari ${D.sandi.length} level (${lulus.length * 20} poin).</p></div>`);
    const dicoba = new Set();
    const upd = () => {
      const k = +$("#k").value; $("#kv").textContent = k;
      $("#roda").innerHTML = Array.from({ length: 26 }, (_, i) => { const a = String.fromCharCode(65 + i); return `<div>${a}<b>${geser(a, L.mode === "dekripsi" ? -k : k)}</b></div>`; }).join("");
      if (!L.kunciDiketahui) { if (k) dicoba.add(k); $("#pratinjau").textContent = geser(cipher, -k); $("#nCoba").textContent = `Geseran dicoba: ${dicoba.size} dari 25`; }
    };
    $("#k").addEventListener("input", upd); upd();
    $$(".level-row button").forEach((b) => b.addEventListener("click", () => halSandi(+b.dataset.l)));
    $("#cekS").addEventListener("click", () => {
      coba++;
      const norm = (s) => s.toUpperCase().replace(/[^A-Z]/g, "");
      const target = L.mode === "dekripsi" ? L.plain : cipher;
      if (norm($("#jwb").value) === norm(target)) {
        if (!lulus.includes(lvl)) { lulus.push(lvl); S.simpan(); S.catat("sandi", lulus.length * 20, { level: lulus.slice().sort().join(",") }); gambarNav(); }
        $("#fbS").innerHTML = `<div class="kotak sukses"><b>Tepat!</b> ${L.mode === "dekripsi" ? "Pesan aslinya: " + L.plain : "Pesan tersandinya: " + cipher}. ${!L.kunciDiketahui ? "Kuncinya adalah " + L.geser + "." : ""}</div>
          ${lvl < D.sandi.length - 1 ? `<button class="btn" id="nextL">Level ${lvl + 2} →</button>` : `<a class="btn" href="#/kasus">Semua level selesai! Lanjut Studi Kasus →</a>`}`;
        const nx = $("#nextL"); if (nx) nx.addEventListener("click", () => halSandi(lvl + 1));
      } else {
        $("#fbS").innerHTML = `<div class="kotak miskonsepsi">Belum tepat (percobaan ${coba}). Periksa arah geseran: dekripsi berarti menggeser <b>mundur</b>.</div>`;
      }
    });
  }

  /* =========================================================
     HALAMAN: STUDI KASUS WARKOP
     ========================================================= */
  const LVL = (k, d) => { const r = k * d; return r >= 6 ? ["Tinggi", "t"] : r >= 3 ? ["Sedang", "s"] : ["Rendah", "r"]; };
  function halKasus() {
    const K = D.kasus;
    const st = S.s.kasus || (S.s.kasus = { pilih: [], nilai: {}, rek: "", kelompok: "" });
    render(`
      <div class="card"><div class="eyebrow">Langkah 6 · Studi kasus (TP 4)</div><h1>☕ ${esc(K.judul)}</h1>
        <div class="cerita">${K.cerita}</div>
        <div class="field" style="margin-top:16px"><label for="kel">Anggota kelompok (pisahkan dengan koma)</label><input id="kel" type="text" value="${esc(st.kelompok)}" placeholder="contoh: Andi, Nur, Fajar"></div>
      </div>
      <div class="card"><div class="eyebrow">Bagian A</div><h2>Identifikasi kondisi yang berisiko</h2>
        <p class="small muted">Centang semua kondisi yang menimbulkan risiko keamanan jaringan.</p>
        <div class="ceklis" id="ceklis">${K.kondisi.map((c, i) => `<label><input type="checkbox" value="${i}" ${st.pilih.includes(i) ? "checked" : ""}><span>${esc(c.t)}</span></label>`).join("")}</div>
      </div>
      <div class="card"><div class="eyebrow">Bagian B</div><h2>Nilai tingkat risikonya</h2>
        <p class="small muted">Untuk setiap kondisi yang kamu centang, tentukan kemungkinan terjadinya dan dampaknya. Lihat matriks di <a href="#/materi/5">Bagian 5</a>.</p>
        <div id="nilaiRisiko"></div>
      </div>
      <div class="card"><div class="eyebrow">Bagian C</div><h2>Rekomendasi untuk Daeng Rudi</h2>
        <p class="small muted">Tulis minimal 3 rekomendasi, satu per baris, urut dari risiko tertinggi. Buat sespesifik mungkin.</p>
        <textarea id="rek" rows="7" placeholder="1. …&#10;2. …&#10;3. …">${esc(st.rek)}</textarea>
        <details style="margin-top:8px"><summary class="small" style="cursor:pointer;color:var(--blue)">Butuh petunjuk? (ketuk ide untuk menambahkannya)</summary>
          <div style="margin-top:6px">${K.pemicuRekomendasi.map((r) => `<span class="chip">${esc(r)}</span>`).join("")}</div></details>
        <div class="btn-row"><button class="btn amber" id="kirimKasus">Kumpulkan analisis</button><button class="btn ghost" id="lihatRubrik">Lihat rubrik</button></div>
        <div id="hasilKasus"></div>
      </div>
      <div class="card"><h3 style="margin-top:0">💬 Diskusikan</h3><p class="small">Bandingkan rekomendasi kelompokmu dengan kelompok lain di <a href="#/forum">Forum Diskusi</a>, lalu lanjutkan ke <a href="#/audit">Audit Wi-Fi Rumah</a>.</p></div>`);

    const simpanDraf = () => { st.kelompok = $("#kel").value; st.rek = $("#rek").value; S.simpan(); };
    const gambarRisiko = () => {
      const pilih = st.pilih.slice().sort((a, b) => a - b);
      $("#nilaiRisiko").innerHTML = pilih.length ? `<div class="risk-row small muted" style="font-weight:700"><span>Kondisi</span><span>Kemungkinan</span><span>Dampak</span><span>Risiko</span></div>` + pilih.map((i) => {
        const v = st.nilai[i] || {}; const lv = v.k && v.d ? LVL(v.k, v.d) : null;
        const sel = (nm, cur) => `<select data-i="${i}" data-f="${nm}"><option value="">–</option>${["Rendah", "Sedang", "Tinggi"].map((t, j) => `<option value="${j + 1}" ${cur == j + 1 ? "selected" : ""}>${t}</option>`).join("")}</select>`;
        return `<div class="risk-row"><span>${esc(D.kasus.kondisi[i].t)}</span>${sel("k", v.k)}${sel("d", v.d)}${lv ? `<span class="lvl ${lv[1]}">${lv[0]}</span>` : `<span class="muted small">–</span>`}</div>`;
      }).join("") : `<p class="muted small">Centang kondisi di Bagian A terlebih dahulu.</p>`;
      $$("#nilaiRisiko select").forEach((s) => s.addEventListener("change", () => { const i = +s.dataset.i; st.nilai[i] = st.nilai[i] || {}; st.nilai[i][s.dataset.f] = +s.value || null; S.simpan(); gambarRisiko(); }));
    };
    $$("#ceklis input").forEach((c) => c.addEventListener("change", () => { st.pilih = $$("#ceklis input:checked").map((x) => +x.value); S.simpan(); gambarRisiko(); }));
    $("#kel").addEventListener("input", simpanDraf); $("#rek").addEventListener("input", simpanDraf);
    $$(".chip").forEach((ch) => ch.addEventListener("click", () => { const t = $("#rek"); const baris = t.value.split("\n").filter((x) => x.trim()).length; t.value = (t.value.trim() ? t.value.trim() + "\n" : "") + (baris + 1) + ". " + ch.textContent; simpanDraf(); }));
    $("#lihatRubrik").addEventListener("click", rubrikModal);
    gambarRisiko();

    $("#kirimKasus").addEventListener("click", () => {
      simpanDraf();
      const rekBaris = st.rek.split("\n").map((x) => x.trim()).filter((x) => x.length > 8);
      if (!st.pilih.length) return toast("Bagian A belum diisi.");
      const belumNilai = st.pilih.filter((i) => !(st.nilai[i] && st.nilai[i].k && st.nilai[i].d));
      if (belumNilai.length) return toast("Lengkapi penilaian risiko di Bagian B.");
      if (rekBaris.length < 3) return toast("Tulis minimal 3 rekomendasi yang jelas.");
      const benarA = K.kondisi.filter((c, i) => c.risiko === st.pilih.includes(i)).length;
      const skorA = benarA / K.kondisi.length * 100;
      const skorC = Math.min(rekBaris.length / 5, 1) * 100;
      const skor = skorA * 0.6 + 100 * 0.15 + skorC * 0.25;
      const ringkasRisiko = st.pilih.map((i) => `${K.kondisi[i].t}: ${LVL(st.nilai[i].k, st.nilai[i].d)[0]}`).join(" | ");
      S.catat("kasus", skor, { kelompok: st.kelompok, identifikasi: benarA + "/" + K.kondisi.length, risiko: ringkasRisiko, rekomendasi: rekBaris.join(" | ") });
      gambarNav();
      const terlewat = K.kondisi.filter((c, i) => c.risiko && !st.pilih.includes(i)).map((c) => c.t);
      const keliru = K.kondisi.filter((c, i) => !c.risiko && st.pilih.includes(i)).map((c) => c.t);
      $("#hasilKasus").innerHTML = `<div class="kotak sukses"><b>Analisis terkumpul.</b> Skor otomatis sementara: <b>${Math.round(skor)}</b>. Nilai akhir ditentukan guru dengan rubrik saat presentasi.</div>
        ${terlewat.length ? `<div class="kotak ingat small"><b>Risiko yang terlewat:</b><br>${terlewat.map(esc).join("<br>")}</div>` : ""}
        ${keliru.length ? `<div class="kotak miskonsepsi small"><b>Bukan risiko keamanan jaringan:</b><br>${keliru.map(esc).join("<br>")}</div>` : ""}`;
    });
  }
  function rubrikModal() {
    const K = D.kasus;
    modal(`<h2>Rubrik penilaian studi kasus</h2><div class="tabel-wrap"><table class="tabel"><thead><tr><th>Aspek</th><th>1</th><th>2</th><th>3 (Baik)</th><th>4</th></tr></thead><tbody>${K.rubrik.map((r) => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<td><b>${esc(c)}</b></td>`).join("")}</tr>`).join("")}</tbody></table></div><button class="btn" data-tutup>Tutup</button>`);
  }

  /* =========================================================
     HALAMAN: AUDIT WI-FI RUMAH
     ========================================================= */
  function halAudit() {
    const A = D.audit;
    const st = S.s.audit && S.s.audit.jaw ? S.s.audit : (S.s.audit = { jaw: Array(A.length).fill(null), refleksi: "" });
    render(`
      <div class="card"><div class="eyebrow">Langkah 6 · Penerapan</div><h1>🏠 Audit Wi-Fi Rumah</h1>
        <p>Periksa keamanan jaringan di rumahmu dengan daftar periksa ini. Hasilnya menjadi laporan rekomendasi untuk keluargamu.</p>
        <div class="kotak ingat small"><b>Aturan audit</b><br>1) Minta izin orang tua sebelum membuka panel router. 2) Jangan mengubah pengaturan tanpa izin pemilik. 3) <b>Jangan menulis kata sandi apa pun</b> di laporan ini. 4) Bila tidak punya Wi-Fi di rumah, audit HP keluarga saja dan pilih "Tidak tahu" untuk item router.</div>
        <p class="small muted">Nilai tugas dihitung dari kelengkapan audit dan refleksi, <b>bukan</b> dari seberapa aman jaringan rumahmu.</p>
      </div>
      <div class="card">
        <div class="ringkas-hasil" style="margin-bottom:14px"><div><b>Skor keamanan rumah: <span id="skorRumah">–</span></b></div><div style="flex:1;min-width:200px"><div class="meter"><i id="jarum" style="left:0%"></i></div></div></div>
        <div id="daftarAudit">${A.map((a, i) => `<div class="audit-item" data-i="${i}"><div class="q">${i + 1}. ${esc(a.t)}</div>
          <details><summary>Cara mengecek</summary>${esc(a.cara)}</details>
          <div class="seg"><button data-v="ya" class="${st.jaw[i] === "ya" ? "pilih ya" : ""}">Ya</button><button data-v="tidak" class="${st.jaw[i] === "tidak" ? "pilih tidak" : ""}">Tidak</button><button data-v="tt" class="${st.jaw[i] === "tt" ? "pilih tt" : ""}">Tidak tahu</button></div></div>`).join("")}</div>
      </div>
      <div class="card"><label for="refl">Refleksi: satu langkah pengamanan yang akan kamu usulkan kepada keluargamu, dan alasannya</label>
        <textarea id="refl" rows="4">${esc(st.refleksi)}</textarea>
        <div class="btn-row"><button class="btn amber" id="kirimAudit">Kumpulkan & buat laporan</button></div></div>
      <div id="laporan"></div>`);
    const hitung = () => {
      const ya = st.jaw.filter((x) => x === "ya").length, isi = st.jaw.filter(Boolean).length;
      const pr = Math.round(ya / A.length * 100);
      $("#skorRumah").textContent = isi ? pr + "%" : "–"; $("#jarum").style.left = pr + "%";
      return pr;
    };
    $$(".audit-item").forEach((el) => {
      const i = +el.dataset.i;
      $$(".seg button", el).forEach((b) => b.addEventListener("click", () => {
        st.jaw[i] = b.dataset.v; S.simpan();
        $$(".seg button", el).forEach((x) => { x.className = x === b ? "pilih " + x.dataset.v : ""; });
        hitung();
      }));
    });
    $("#refl").addEventListener("input", (e) => { st.refleksi = e.target.value; S.simpan(); });
    hitung();
    $("#kirimAudit").addEventListener("click", () => {
      const kosong = st.jaw.map((x, i) => x ? null : i + 1).filter(Boolean);
      if (kosong.length) return toast("Item " + kosong.join(", ") + " belum diisi.");
      if (st.refleksi.trim().length < 20) return toast("Tulis refleksi minimal satu kalimat lengkap.");
      const pr = hitung();
      S.catat("audit", 100, { skorRumah: pr, jaw: st.jaw.map((x) => x === "ya" ? "Y" : x === "tidak" ? "T" : "?").join(""), refleksi: st.refleksi.slice(0, 500) });
      gambarNav();
      const saran = A.map((a, i) => st.jaw[i] !== "ya" ? `<li><b>${esc(a.t)}</b><br><span class="small">${esc(a.saran)}</span></li>` : "").join("");
      const u = S.s.user;
      $("#laporan").innerHTML = `<div class="card"><div class="eyebrow">Laporan audit</div><h2>Laporan Keamanan Wi-Fi Rumah</h2>
        <p class="small">Disusun oleh <b>${esc(u.nama)}</b> (${esc(u.kelas)}/${esc(u.absen)}) · ${new Date().toLocaleDateString("id-ID", { dateStyle: "long" })}</p>
        <p>Skor keamanan: <b>${pr}%</b> (${st.jaw.filter((x) => x === "ya").length} dari ${A.length} item aman)</p>
        ${saran ? `<h3>Rekomendasi untuk keluarga</h3><ol>${saran}</ol>` : `<div class="kotak sukses">Semua item sudah aman. Hebat!</div>`}
        <h3>Usulan utama saya</h3><p>${esc(st.refleksi)}</p>
        <div class="btn-row"><button class="btn" onclick="window.print()">🖨️ Cetak / simpan PDF</button></div></div>`;
      $("#laporan").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* =========================================================
     HALAMAN: FORUM DISKUSI
     ========================================================= */
  const TOPIK = ["Studi Kasus Warkop", "Audit Wi-Fi Rumah", "Tanya Jawab Materi"];
  function halForum(topik) {
    topik = topik || TOPIK[0];
    if (!S.aktif()) {
      return render(`<div class="card"><div class="eyebrow">Forum Diskusi</div><h1>💬 Forum Diskusi</h1>
        <p>Forum memerlukan sambungan Google Sheets yang belum diatur guru.</p>
        ${C.tautan.googleClassroom ? `<a class="btn" target="_blank" rel="noopener" href="${esc(C.tautan.googleClassroom)}">Diskusi di Google Classroom</a>` : "<p class='muted small'>Sementara, gunakan forum (Forum Kelas) di Google Classroom.</p>"}</div>`);
    }
    render(`<div class="card"><div class="eyebrow">Forum Diskusi · kelas ${esc(S.s.user.kelas)}</div><h1>💬 Forum Diskusi</h1>
      <div class="level-row">${TOPIK.map((t) => `<button data-t="${esc(t)}" class="${t === topik ? "aktif" : ""}">${esc(t)}</button>`).join("")}</div>
      <textarea id="isiPost" rows="3" maxlength="800" placeholder="Tulis pendapat, pertanyaan, atau tanggapan dengan sopan…"></textarea>
      <div class="btn-row"><button class="btn amber" id="kirimPost">Kirim</button></div></div>
      <div class="card"><div id="posts" class="muted">Memuat…</div></div>`);
    $$(".level-row button").forEach((b) => b.addEventListener("click", () => halForum(b.dataset.t)));
    const muat = async () => {
      try {
        const j = await S.ambil("forum", { topik, kelas: S.s.user.kelas });
        $("#posts").innerHTML = j.data.length ? j.data.map((p) => `<div class="post"><div class="meta"><b>${esc(p.nama)}</b> · ${esc(p.kelas)} · ${new Date(p.waktu).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</div><div>${esc(p.isi).replace(/\n/g, "<br>")}</div></div>`).join("") : "Belum ada diskusi. Jadilah yang pertama!";
      } catch (e) { $("#posts").textContent = "Gagal memuat forum: " + e.message; }
    };
    $("#kirimPost").addEventListener("click", async (e) => {
      const isi = $("#isiPost").value.trim();
      if (isi.length < 5) return toast("Tulisan terlalu pendek.");
      e.target.disabled = true;
      try { await S.kirimLangsung({ action: "forum", siswa: S.s.user, topik, isi }); $("#isiPost").value = ""; toast("Terkirim."); muat(); }
      catch (err) { toast("Gagal: " + err.message); }
      e.target.disabled = false;
    });
    muat();
  }

  /* =========================================================
     HALAMAN: ANGKET
     ========================================================= */
  function halAngket() {
    const jaw = Array(D.angket.length).fill(null);
    const skala = ["Tidak setuju", "Kurang setuju", "Setuju", "Sangat setuju"];
    render(`<div class="card"><div class="eyebrow">Langkah 7</div><h1>📝 Angket Kebermanfaatan</h1>
      <p class="small">Bantu guru memperbaiki Benteng Jaringan. Jawabanmu tidak memengaruhi nilai.</p>
      ${selesai("angket") ? `<div class="kotak sukses small">Kamu sudah mengisi angket. Mengisi lagi akan memperbarui jawabanmu.</div>` : ""}
      ${D.angket.map((t, i) => `<div class="soal" data-i="${i}"><div class="tanya">${i + 1}. ${esc(t)}</div><div class="opsi" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">${skala.map((s, j) => `<button data-v="${j + 1}">${j + 1} · ${s}</button>`).join("")}</div></div>`).join("")}
      <label for="saran">Saran atau fitur yang kamu inginkan</label><textarea id="saran" rows="3" maxlength="500"></textarea>
      <div class="btn-row"><button class="btn amber" id="kirimAngket">Kirim angket</button></div></div>`);
    $$(".soal").forEach((el) => { const i = +el.dataset.i; $$("button", el).forEach((b) => b.addEventListener("click", () => { jaw[i] = +b.dataset.v; $$("button", el).forEach((x) => x.classList.toggle("pilih", x === b)); })); });
    $("#kirimAngket").addEventListener("click", () => {
      if (jaw.includes(null)) return toast("Jawab semua pernyataan.");
      const rata = jaw.reduce((a, b) => a + b, 0) / jaw.length;
      delete S.s.skor.angket; // angket: selalu jawaban terbaru
      S.catat("angket", rata * 25, { rata: Math.round(rata * 100) / 100, jaw: jaw.join(""), saran: $("#saran").value.slice(0, 500) });
      gambarNav();
      render(`<div class="card"><h2>Terima kasih! 🙏</h2><p>Masukanmu sangat membantu. Rata-rata penilaianmu: <b>${rata.toFixed(2)}</b> dari 4.</p><a class="btn" href="#/rapor">Lihat rapor saya</a></div>`);
    });
  }

  /* =========================================================
     HALAMAN: RAPOR SAYA
     ========================================================= */
  function halRapor() {
    const u = S.s.user;
    const baris = AKT.map(([a, t]) => {
      const r = S.s.skor[a]; const n = r ? r.skor : null;
      const ket = a === "angket" ? (n != null ? "Terisi (" + (n / 25).toFixed(2) + "/4)" : "-") : a === "pretest" ? (n != null ? "Diagnostik" : "-") : a.startsWith("cp") ? (n == null ? "-" : n >= BATAS_CP ? "Lulus" : "Belum lulus") : (n == null ? "-" : a === "posttest" ? (n >= C.kkm ? "Tuntas" : "Belum tuntas") : "Selesai");
      return `<tr><td>${t}</td><td class="n">${a === "angket" || n == null ? "–" : n}</td><td>${ket}</td><td class="small muted">${r ? new Date(r.waktu).toLocaleDateString("id-ID") : ""}</td></tr>`;
    }).join("");
    render(`<div class="card"><div class="eyebrow">Rapor belajar</div><h1>📊 ${esc(u.nama)}</h1>
      <p class="muted">${esc(u.kelas)} · absen ${esc(u.absen)} · ${persenSelesai()}% selesai</p>
      <div class="tabel-wrap"><table class="tabel rekap"><thead><tr><th>Aktivitas</th><th>Nilai</th><th>Keterangan</th><th>Tanggal</th></tr></thead><tbody>${baris}</tbody></table></div>
      ${S.s.antrian.length ? `<div class="kotak ingat small">${S.s.antrian.length} nilai menunggu terkirim (periksa koneksi internet).</div>` : ""}
      <div class="btn-row"><button class="btn" onclick="window.print()">🖨️ Cetak</button>${S.s.antrian.length ? `<button class="btn ghost" id="sinkron">Kirim ulang nilai</button>` : ""}<button class="btn ghost" id="keluar">Keluar</button></div></div>`);
    const sk = $("#sinkron"); if (sk) sk.addEventListener("click", async () => { await S.kirimAntrian(); halRapor(); toast(S.s.antrian.length ? "Masih gagal, coba lagi nanti." : "Semua nilai terkirim."); });
    $("#keluar").addEventListener("click", () => {
      const msg = S.aktif() && !S.s.antrian.length ? "Keluar dari akun ini?" : "Keluar akan MENGHAPUS nilai yang tersimpan di perangkat ini" + (S.aktif() ? " dan belum terkirim" : "") + ". Lanjutkan?";
      if (confirm(msg)) { S.keluar(); location.hash = "#/"; rute(); }
    });
  }

  /* =========================================================
     HALAMAN: PAPAN PERINGKAT
     ========================================================= */
  async function halPeringkat() {
    render(`<div class="card"><div class="eyebrow">Gamifikasi</div><h1>🏆 Papan Peringkat</h1>
      <p class="small muted">Poin = nilai Lab Simulasi + Kuis Luruskan Pemahaman + Tantangan Sandi (maksimal 300).</p><div id="lb">Memuat…</div></div>`);
    const poinSaya = (S.nilai("lab") || 0) + (S.nilai("kuis") || 0) + (S.nilai("sandi") || 0);
    if (!S.aktif()) { $("#lb").innerHTML = `<p>Poinmu: <b>${poinSaya}</b>. Papan peringkat kelas akan tampil setelah guru menyambungkan Google Sheets.</p>`; return; }
    try {
      const j = await S.ambil("peringkat", { kelas: S.s.user.kelas });
      $("#lb").innerHTML = `<div class="tabel-wrap"><table class="tabel"><thead><tr><th>#</th><th>Nama</th><th>Poin</th></tr></thead><tbody>${j.data.slice(0, 30).map((r, i) => `<tr ${r.nama === S.s.user.nama ? 'style="background:var(--amber-soft)"' : ""}><td>${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</td><td>${esc(r.nama)}</td><td><b>${r.poin}</b></td></tr>`).join("") || '<tr><td colspan="3" class="muted">Belum ada data.</td></tr>'}</tbody></table></div>`;
    } catch (e) { $("#lb").textContent = "Gagal memuat: " + e.message; }
  }

  /* =========================================================
     HALAMAN: REKAP GURU
     ========================================================= */
  function halGuru() {
    if (!S.aktif()) {
      return render(`<div class="card"><div class="eyebrow">Guru</div><h1>🧑‍🏫 Rekap Nilai Guru</h1>
        <p>Rekap seluruh murid memerlukan Google Sheets. Isi <code>apiUrl</code> di file <code>js/config.js</code> sesuai panduan README (langkah 2), lalu deploy ulang.</p>
        <p class="small muted">Tanpa Google Sheets, setiap murid tetap bisa melihat nilainya di menu Rapor Saya dan mencetaknya untuk dikumpulkan.</p></div>`);
    }
    const pinTersimpan = sessionStorage.getItem("bj_pin") || "";
    render(`<div class="card"><div class="eyebrow">Guru</div><h1>🧑‍🏫 Rekap Nilai Guru</h1>
      <form id="fPin" style="display:flex;gap:10px;flex-wrap:wrap;max-width:420px"><input type="password" id="pin" placeholder="PIN guru" value="${esc(pinTersimpan)}" style="flex:1"><button class="btn amber">Buka rekap</button></form></div>
      <div id="rekap"></div>`);
    $("#fPin").addEventListener("submit", (e) => { e.preventDefault(); muatRekap($("#pin").value); });
    if (pinTersimpan) muatRekap(pinTersimpan);
  }

  async function muatRekap(pin) {
    const el = $("#rekap"); el.innerHTML = `<div class="card muted">Memuat data…</div>`;
    let j;
    try { j = await S.ambil("rekap", { pin }); } catch (e) { el.innerHTML = `<div class="card"><div class="kotak miskonsepsi">${esc(e.message)}</div></div>`; return; }
    sessionStorage.setItem("bj_pin", pin);
    // Gabungkan: pre-test = percobaan pertama, lainnya = nilai terbaik
    const murid = {};
    j.data.forEach((r) => {
      const id = (r.kelas + "|" + r.absen + "|" + String(r.nama).toLowerCase()).trim();
      const m = murid[id] || (murid[id] = { nama: r.nama, kelas: r.kelas, absen: r.absen, n: {}, d: {}, terakhir: 0 });
      m.terakhir = Math.max(m.terakhir, new Date(r.waktu).getTime() || 0);
      if (r.aktivitas === "masuk") return;
      const s = Number(r.skor); const ada = m.n[r.aktivitas];
      if (r.aktivitas === "pretest") { if (ada == null) { m.n.pretest = s; m.d.pretest = r.detail; } }
      else if (r.aktivitas === "angket") { m.n.angket = s; m.d.angket = r.detail; }
      else if (ada == null || s >= ada) { m.n[r.aktivitas] = s; m.d[r.aktivitas] = r.detail; }
    });
    const rubrik = j.rubrik || {};
    Object.values(murid).forEach((m) => { const rb = rubrik[(m.kelas + "|" + m.absen + "|" + String(m.nama).toLowerCase())]; if (rb) m.rubrik = rb; });
    const semua = Object.values(murid).sort((a, b) => a.kelas.localeCompare(b.kelas) || Number(a.absen) - Number(b.absen));
    const kelasAda = [...new Set(semua.map((m) => m.kelas))].sort();
    let filter = sessionStorage.getItem("bj_kelas") || "";

    const gambar = () => {
      const ms = semua.filter((m) => !filter || m.kelas === filter);
      const N = ms.length || 1;
      const ikutPost = ms.filter((m) => m.n.posttest != null);
      const tuntas = ikutPost.filter((m) => m.n.posttest >= C.kkm).length;
      const pasangan = ms.filter((m) => m.n.pretest != null && m.n.posttest != null);
      const gain = pasangan.length ? pasangan.reduce((a, m) => a + (m.n.posttest - m.n.pretest), 0) / pasangan.length : null;
      const lengkap = ms.filter((m) => [1, 2, 3, 4, 5].every((i) => m.n["cp" + i] >= BATAS_CP) && m.n.lab != null).length;
      const dinilai = ms.filter((m) => m.rubrik);
      const baik = dinilai.filter((m) => m.rubrik.rata >= 3).length;
      const angket = ms.filter((m) => m.n.angket != null);
      const rataAngket = angket.length ? angket.reduce((a, m) => a + m.n.angket / 25, 0) / angket.length : null;
      const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
      const ind = (judul, nilai, target, ok, ket) => `<div class="indikator"><div class="small muted">${judul}</div><div class="angka" style="color:${ok == null ? "var(--muted)" : ok ? "var(--teal)" : "var(--red)"}">${nilai}</div><div class="target">Target ${target} · ${ket}</div></div>`;

      // Analisis miskonsepsi pre-test per soal
      const pre = ms.map((m) => parseDetail(m.d.pretest).kode).filter(Boolean);
      const post = ms.map((m) => parseDetail(m.d.posttest).kode).filter(Boolean);
      const mPersen = (arr, i) => arr.length ? Math.round(arr.filter((k) => k[i] === "M").length / arr.length * 100) : null;

      const kol = ["pretest", "cp1", "cp2", "cp3", "cp4", "cp5", "lab", "kuis", "sandi", "kasus", "audit", "posttest"];
      const lbl = ["Pre", "CP1", "CP2", "CP3", "CP4", "CP5", "Lab", "Kuis", "Sandi", "Kasus", "Audit", "Post"];
      el.innerHTML = `
        <div class="card"><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between">
          <div><label for="fKelas">Kelas</label><select id="fKelas" style="width:auto"><option value="">Semua kelas</option>${kelasAda.map((k) => `<option ${k === filter ? "selected" : ""}>${esc(k)}</option>`).join("")}</select></div>
          <div><label for="bagian">Bagian materi dibuka</label><select id="bagian" style="width:auto">${[1, 2, 3, 4, 5].map((i) => `<option value="${i}" ${i === Number(C.bagianTerbuka) ? "selected" : ""}>Bagian 1–${i}</option>`).join("")}</select></div>
          <div class="btn-row" style="margin:0"><button class="btn ghost kecil" id="csv">⬇️ Unduh CSV</button><button class="btn ghost kecil" id="segar">↻ Muat ulang</button></div>
        </div></div>
        <h2>Indikator keberhasilan (LK-1 nomor 5 & 9)</h2>
        <div class="grid g3" style="margin-bottom:18px">
          ${ind("Murid tuntas post-test (≥ " + C.kkm + ")", ikutPost.length ? pct(tuntas, ikutPost.length) + "%" : "–", "≥ 80%", ikutPost.length ? pct(tuntas, ikutPost.length) >= 80 : null, `${tuntas}/${ikutPost.length} murid`)}
          ${ind("Rata-rata kenaikan pre → post", gain == null ? "–" : (gain >= 0 ? "+" : "") + gain.toFixed(1), "≥ +20 poin", gain == null ? null : gain >= 20, `${pasangan.length} murid berpasangan`)}
          ${ind("Selesai semua checkpoint + lab", pct(lengkap, ms.length) + "%", "≥ 85%", ms.length ? pct(lengkap, ms.length) >= 85 : null, `${lengkap}/${ms.length} murid`)}
          ${ind("Studi kasus dinilai Baik (≥ 3)", dinilai.length ? pct(baik, dinilai.length) + "%" : "–", "≥ 75%", dinilai.length ? pct(baik, dinilai.length) >= 75 : null, `${dinilai.length} laporan dinilai`)}
          ${ind("Rata-rata angket murid", rataAngket == null ? "–" : rataAngket.toFixed(2), "≥ 3,00", rataAngket == null ? null : rataAngket >= 3, `${angket.length} responden`)}
          ${ind("Murid aktif 7 hari terakhir", pct(ms.filter((m) => Date.now() - m.terakhir < 7 * 864e5).length, ms.length) + "%", "≥ 85%", ms.length ? pct(ms.filter((m) => Date.now() - m.terakhir < 7 * 864e5).length, ms.length) >= 85 : null, "akses mingguan")}
        </div>
        <div class="card"><h2>Rekap nilai (${ms.length} murid)</h2><div class="tabel-wrap"><table class="tabel rekap"><thead><tr><th>Abs</th><th>Nama</th><th>Kelas</th>${lbl.map((l) => `<th>${l}</th>`).join("")}<th>Gain</th><th>Rubrik</th><th>Status</th></tr></thead><tbody>
          ${ms.map((m, idx) => `<tr><td>${esc(m.absen)}</td><td>${esc(m.nama)}</td><td>${esc(m.kelas)}</td>${kol.map((k) => { const v = m.n[k]; const cls = v == null ? "" : k === "posttest" ? (v >= C.kkm ? "lulus" : "gagal") : k.startsWith("cp") && v < BATAS_CP ? "gagal" : ""; return `<td class="n ${cls}">${v == null ? "·" : Math.round(v)}</td>`; }).join("")}
            <td class="n">${m.n.pretest != null && m.n.posttest != null ? (m.n.posttest - m.n.pretest > 0 ? "+" : "") + Math.round(m.n.posttest - m.n.pretest) : "·"}</td>
            <td class="n">${m.n.kasus != null ? `<button class="btn ghost kecil" data-rb="${semua.indexOf(m)}">${m.rubrik ? m.rubrik.rata.toFixed(1) : "Nilai"}</button>` : "·"}</td>
            <td>${m.n.posttest == null ? '<span class="badge">Belum post-test</span>' : m.n.posttest >= C.kkm ? '<span class="badge ok">Pengayaan</span>' : '<span class="badge no">Remedial</span>'}</td></tr>`).join("") || `<tr><td colspan="18" class="muted">Belum ada data.</td></tr>`}
        </tbody></table></div></div>
        <div class="card"><h2>Peta miskonsepsi per soal</h2><p class="small muted">Persentase murid yang menjawab salah padahal yakin (kode M). Bandingkan pre-test dan post-test untuk melihat miskonsepsi yang sudah terluruskan.</p>
          <div class="tabel-wrap"><table class="tabel"><thead><tr><th>No</th><th>Pernyataan/soal</th><th>Bagian</th><th>M pre</th><th>M post</th></tr></thead><tbody>
          ${D.tes.map((q, i) => { const a = mPersen(pre, i), b = mPersen(post, i); return `<tr><td>${i + 1}</td><td class="small">${esc(q.t)}</td><td class="n">${q.b}</td><td class="n" style="${a >= 30 ? "color:var(--red);font-weight:700" : ""}">${a == null ? "·" : a + "%"}</td><td class="n">${b == null ? "·" : b + "%"}</td></tr>`; }).join("")}
          </tbody></table></div></div>`;

      $("#fKelas").addEventListener("change", (e) => { filter = e.target.value; sessionStorage.setItem("bj_kelas", filter); gambar(); });
      $("#segar").addEventListener("click", () => muatRekap(pin));
      $("#bagian").addEventListener("change", async (e) => {
        try { await S.kirimLangsung({ action: "pengaturan", pin, bagianTerbuka: Number(e.target.value) }); C.bagianTerbuka = Number(e.target.value); toast("Bagian 1–" + e.target.value + " kini terbuka untuk murid."); }
        catch (err) { toast("Gagal: " + err.message); }
      });
      $("#csv").addEventListener("click", () => {
        const head = ["Absen", "Nama", "Kelas"].concat(lbl, ["Gain", "Rubrik", "Rekomendasi studi kasus", "Refleksi audit"]);
        const rows = ms.map((m) => [m.absen, m.nama, m.kelas].concat(kol.map((k) => m.n[k] == null ? "" : Math.round(m.n[k])),
          [m.n.pretest != null && m.n.posttest != null ? Math.round(m.n.posttest - m.n.pretest) : "", m.rubrik ? m.rubrik.rata : "", parseDetail(m.d.kasus).rekomendasi || "", parseDetail(m.d.audit).refleksi || ""]));
        const csv = [head].concat(rows).map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\r\n");
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" }));
        a.download = `rekap-benteng-jaringan-${filter || "semua"}.csv`; a.click();
      });
      $$("[data-rb]").forEach((b) => b.addEventListener("click", () => nilaiRubrik(semua[+b.dataset.rb], pin, gambar)));
    };
    gambar();
  }
  function parseDetail(d) { if (!d) return {}; if (typeof d === "object") return d; try { return JSON.parse(d); } catch (e) { return {}; } }

  function nilaiRubrik(m, pin, selesaiCb) {
    const d = parseDetail(m.d.kasus); const K = D.kasus;
    const cur = (m.rubrik && m.rubrik.skor) || [];
    const bg = modal(`<h2>Rubrik studi kasus</h2><p class="small"><b>${esc(m.nama)}</b> (${esc(m.kelas)}) · kelompok: ${esc(d.kelompok || "-")}</p>
      <div class="kotak analogi small"><b>Identifikasi benar:</b> ${esc(d.identifikasi || "-")}<br><b>Penilaian risiko:</b> ${esc(d.risiko || "-")}<br><b>Rekomendasi:</b> ${esc(d.rekomendasi || "-").replace(/ \| /g, "<br>")}</div>
      ${K.rubrik.map((r, i) => `<div class="field"><label>${esc(r[0])}</label><div class="seg">${[1, 2, 3, 4].map((v) => `<button data-a="${i}" data-v="${v}" class="${cur[i] === v ? "pilih ya" : ""}" title="${esc(r[v])}">${v}</button>`).join("")}</div></div>`).join("")}
      <div class="btn-row"><button class="btn amber" id="simpanRb">Simpan nilai</button><button class="btn ghost" data-tutup>Batal</button></div>`);
    const skor = cur.slice();
    $$("[data-a]", bg).forEach((b) => b.addEventListener("click", () => { const a = +b.dataset.a; skor[a] = +b.dataset.v; $$(`[data-a="${a}"]`, bg).forEach((x) => x.className = x === b ? "pilih ya" : ""); }));
    $("#simpanRb", bg).addEventListener("click", async () => {
      if (skor.filter(Boolean).length < K.rubrik.length) return toast("Isi semua aspek rubrik.");
      const rata = skor.reduce((a, b) => a + b, 0) / skor.length;
      try {
        await S.kirimLangsung({ action: "rubrik", pin, siswa: { nama: m.nama, kelas: m.kelas, absen: m.absen }, skor, rata });
        m.rubrik = { skor, rata }; bg.remove(); toast("Nilai rubrik tersimpan."); selesaiCb();
      } catch (e) { toast("Gagal: " + e.message); }
    });
  }

  /* =========================================================
     ROUTER
     ========================================================= */
  function rute() {
    document.body.classList.remove("nav-buka");
    const h = location.hash.replace(/^#\/?/, "");
    const [p, q] = h.split("/");
    gambarNav();
    if (p === "guru") return halGuru();
    if (!S.s.user) return halMasuk();
    switch (p) {
      case "": return beranda();
      case "pretest": return halTes("pretest");
      case "posttest": return halTes("posttest");
      case "materi": return q ? halMateri(Number(q)) : halMateriDaftar();
      case "glosarium": return halGlosarium();
      case "lab": return window.Lab.render(app, { toast, simpanSkor: (s, d) => { const r = S.catat("lab", s, d); gambarNav(); return r; }, user: S.s.user, store: S });
      case "kuis": return halKuis();
      case "sandi": return halSandi();
      case "kasus": return halKasus();
      case "audit": return halAudit();
      case "forum": return halForum();
      case "angket": return halAngket();
      case "rapor": return halRapor();
      case "peringkat": return halPeringkat();
      default: return beranda();
    }
  }

  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-buka"));
  $("#scrim").addEventListener("click", () => document.body.classList.remove("nav-buka"));
  window.addEventListener("hashchange", rute);
  window.addEventListener("online", () => S.kirimAntrian());

  (async function mulai() {
    const c = localStorage.getItem("bj_bagian"); if (c && S.aktif()) C.bagianTerbuka = Number(c);
    rute();
    const sebelum = C.bagianTerbuka;
    await S.sinkronPengaturan();
    if (C.bagianTerbuka !== sebelum) rute();
    S.kirimAntrian();
  })();
})();
