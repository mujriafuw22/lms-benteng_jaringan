/**
 * BENTENG JARINGAN · Backend Google Sheets (Google Apps Script)
 * ------------------------------------------------------------
 * Cara pasang (ringkas, lengkapnya di README):
 * 1. Buat Google Sheets baru → Ekstensi → Apps Script.
 * 2. Hapus isi Code.gs, tempel seluruh file ini, ganti PIN_GURU di bawah.
 * 3. Jalankan fungsi `setup` sekali (izinkan akses).
 * 4. Terapkan → Deployment baru → Jenis: Aplikasi web
 *    - Jalankan sebagai: Saya
 *    - Yang memiliki akses: Siapa saja
 * 5. Salin URL aplikasi web (berakhiran /exec) ke js/config.js → apiUrl.
 */

const PIN_GURU = "ganti-pin-ini";   // ← GANTI dengan PIN rahasia Bapak/Ibu

const AKTIVITAS = ["masuk", "pretest", "cp1", "cp2", "cp3", "cp4", "cp5", "lab", "kuis", "sandi", "kasus", "audit", "posttest", "angket"];
const TOPIK = ["Studi Kasus Warkop", "Audit Wi-Fi Rumah", "Tanya Jawab Materi"];

function setup() {
  const ss = SpreadsheetApp.getActive();
  const buat = (nama, kolom) => {
    let sh = ss.getSheetByName(nama);
    if (!sh) sh = ss.insertSheet(nama);
    if (sh.getLastRow() === 0) { sh.appendRow(kolom); sh.setFrozenRows(1); sh.getRange(1, 1, 1, kolom.length).setFontWeight("bold"); }
    return sh;
  };
  buat("Nilai", ["Waktu", "Nama", "Kelas", "Absen", "Aktivitas", "Skor", "Percobaan", "Detail"]);
  buat("Forum", ["Waktu", "Nama", "Kelas", "Absen", "Topik", "Isi", "Tampil"]);
  buat("Rubrik", ["Waktu", "Kunci", "Nama", "Kelas", "Absen", "Skor", "Rata"]);
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty("BAGIAN_TERBUKA")) p.setProperty("BAGIAN_TERBUKA", "1");
  const s1 = ss.getSheetByName("Sheet1") || ss.getSheetByName("Lembar1");
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
}

/* ---------- util ---------- */
function jawab(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function bersih(v, max) {
  let s = String(v == null ? "" : v).slice(0, max || 200);
  if (/^[=+\-@]/.test(s)) s = "'" + s;          // cegah injeksi formula
  return s;
}
function kunciSiswa(s) {
  return (String(s.kelas) + "|" + String(s.absen) + "|" + String(s.nama).toLowerCase()).trim();
}
function siswaValid(s) {
  return s && String(s.nama || "").trim().length >= 2 && String(s.kelas || "").trim() && String(s.absen || "").trim();
}
function cekPin(pin) { return String(pin || "") === PIN_GURU && PIN_GURU !== "ganti-pin-ini"; }
function sheet(nama) { return SpreadsheetApp.getActive().getSheetByName(nama); }

/* ---------- POST ---------- */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return jawab({ ok: false, pesan: "Data tidak valid" }); }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    switch (d.action) {
      case "skor":
      case "masuk": {
        if (!siswaValid(d.siswa)) return jawab({ ok: false, pesan: "Identitas murid tidak lengkap" });
        const akt = d.action === "masuk" ? "masuk" : String(d.aktivitas);
        if (AKTIVITAS.indexOf(akt) < 0) return jawab({ ok: false, pesan: "Aktivitas tidak dikenal" });
        const skor = Math.max(0, Math.min(100, Number(d.skor) || 0));
        sheet("Nilai").appendRow([new Date(), bersih(d.siswa.nama, 60), bersih(d.siswa.kelas, 10), bersih(d.siswa.absen, 4), akt, skor, Number(d.percobaan) || 1, bersih(JSON.stringify(d.detail || {}), 3000)]);
        return jawab({ ok: true });
      }
      case "forum": {
        if (!siswaValid(d.siswa)) return jawab({ ok: false, pesan: "Identitas murid tidak lengkap" });
        if (TOPIK.indexOf(d.topik) < 0) return jawab({ ok: false, pesan: "Topik tidak dikenal" });
        const isi = String(d.isi || "").trim();
        if (isi.length < 5) return jawab({ ok: false, pesan: "Tulisan terlalu pendek" });
        sheet("Forum").appendRow([new Date(), bersih(d.siswa.nama, 60), bersih(d.siswa.kelas, 10), bersih(d.siswa.absen, 4), d.topik, bersih(isi, 800), true]);
        return jawab({ ok: true });
      }
      case "pengaturan": {
        if (!cekPin(d.pin)) return jawab({ ok: false, pesan: "PIN salah" });
        const b = Math.max(1, Math.min(5, Number(d.bagianTerbuka) || 1));
        PropertiesService.getScriptProperties().setProperty("BAGIAN_TERBUKA", String(b));
        return jawab({ ok: true, bagianTerbuka: b });
      }
      case "rubrik": {
        if (!cekPin(d.pin)) return jawab({ ok: false, pesan: "PIN salah" });
        const k = kunciSiswa(d.siswa);
        const sh = sheet("Rubrik");
        const data = sh.getDataRange().getValues();
        const baris = [new Date(), k, d.siswa.nama, d.siswa.kelas, d.siswa.absen, (d.skor || []).join(","), Number(d.rata) || 0];
        for (let i = 1; i < data.length; i++) {
          if (data[i][1] === k) { sh.getRange(i + 1, 1, 1, baris.length).setValues([baris]); return jawab({ ok: true }); }
        }
        sh.appendRow(baris);
        return jawab({ ok: true });
      }
    }
    return jawab({ ok: false, pesan: "Aksi tidak dikenal" });
  } catch (err) {
    return jawab({ ok: false, pesan: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- GET ---------- */
function doGet(e) {
  const q = e.parameter || {};
  try {
    switch (q.action) {
      case "pengaturan":
        return jawab({ ok: true, bagianTerbuka: Number(PropertiesService.getScriptProperties().getProperty("BAGIAN_TERBUKA") || 1) });

      case "forum": {
        const data = sheet("Forum").getDataRange().getValues().slice(1);
        const hasil = data
          .filter((r) => r[4] === q.topik && String(r[2]) === String(q.kelas) && r[6] !== false && String(r[6]).toUpperCase() !== "FALSE")
          .slice(-100).reverse()
          .map((r) => ({ waktu: r[0], nama: r[1], kelas: r[2], isi: r[5] }));
        return jawab({ ok: true, data: hasil });
      }

      case "peringkat": {
        const data = sheet("Nilai").getDataRange().getValues().slice(1);
        const m = {};
        data.forEach((r) => {
          if (String(r[2]) !== String(q.kelas)) return;
          if (["lab", "kuis", "sandi"].indexOf(r[4]) < 0) return;
          const k = kunciSiswa({ nama: r[1], kelas: r[2], absen: r[3] });
          const o = m[k] || (m[k] = { nama: r[1], n: {} });
          o.n[r[4]] = Math.max(o.n[r[4]] || 0, Number(r[5]) || 0);
        });
        const hasil = Object.keys(m).map((k) => ({ nama: m[k].nama, poin: Math.round((m[k].n.lab || 0) + (m[k].n.kuis || 0) + (m[k].n.sandi || 0)) }))
          .sort((a, b) => b.poin - a.poin);
        return jawab({ ok: true, data: hasil });
      }

      case "rekap": {
        if (!cekPin(q.pin)) return jawab({ ok: false, pesan: PIN_GURU === "ganti-pin-ini" ? "PIN guru belum diganti di Apps Script" : "PIN salah" });
        const data = sheet("Nilai").getDataRange().getValues().slice(1).map((r) => ({
          waktu: r[0], nama: r[1], kelas: String(r[2]), absen: String(r[3]), aktivitas: r[4], skor: r[5], percobaan: r[6], detail: r[7]
        }));
        const rubrik = {};
        sheet("Rubrik").getDataRange().getValues().slice(1).forEach((r) => {
          rubrik[r[1]] = { skor: String(r[5]).split(",").map(Number), rata: Number(r[6]) };
        });
        return jawab({ ok: true, data: data, rubrik: rubrik });
      }
    }
    return jawab({ ok: true, pesan: "Benteng Jaringan API aktif" });
  } catch (err) {
    return jawab({ ok: false, pesan: String(err) });
  }
}
