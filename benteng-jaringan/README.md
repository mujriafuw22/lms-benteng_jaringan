# Benteng Jaringan · LMS Keamanan Jaringan Kelas XI

LMS Informatika Fase F (TP 2.5) untuk SMAN 22 Makassar, dibangun dari LK-1 *Idea Card*.
Situs statis (HTML + CSS + JavaScript, tanpa proses build) sehingga bisa langsung di-deploy ke **Vercel**.
Nilai murid bisa disimpan ke **Google Sheets** melalui Google Apps Script (opsional).

## Isi LMS (sesuai LK-1 nomor 7)

| Menu | Isi | TP |
|---|---|---|
| Peta Belajar & Pre-test | Alur 7 langkah, pre-test diagnostik 12 soal dua tingkat (jawaban + keyakinan) untuk mendeteksi miskonsepsi | – |
| Ruang Materi | 5 bagian (C-I-A & ancaman, tiga pilar, pengamanan Wi-Fi, kabel & perangkat, analisis risiko), slot video YouTube, infografis, checkpoint 3 soal per bagian, glosarium 26 istilah | TP 1–2 |
| Lab Simulasi Router | Panel router tiruan "BentengLink": login admin/admin, ganti WPA3, sandi kuat, admin, WPS, firmware, remote, jaringan tamu, skor otomatis, laporan konfigurasi | TP 3 |
| Luruskan Pemahaman & Tantangan | 10 miskonsepsi Benar/Salah + alasan, 5 level sandi geser (enkripsi, dekripsi, brute force), papan peringkat | TP 1–2 |
| Studi Kasus & Audit Wi-Fi Rumah | Kasus Warkop Daeng Ngopi (identifikasi, matriks risiko, rekomendasi, rubrik), audit 12 item + laporan cetak, forum diskusi | TP 4 |
| Evaluasi | Post-test + remedial/pengayaan otomatis, angket kebermanfaatan, rapor murid | – |
| Rekap Guru (ber-PIN) | Tabel nilai, 6 indikator keberhasilan LK-1, peta miskonsepsi pre vs post, rubrik studi kasus, buka bagian materi bertahap, unduh CSV | – |

## Struktur folder

```
benteng-jaringan/
├── index.html
├── vercel.json
├── assets/        style.css, logo.svg
├── js/
│   ├── config.js  ← PENGATURAN (satu-satunya file yang perlu diubah)
│   ├── data.js    ← isi materi, soal, glosarium, studi kasus (boleh diedit)
│   ├── store.js, app.js, lab.js
└── apps-script/Code.gs  ← backend Google Sheets
```

---

## Langkah 1 · Online-kan di Vercel

### Cara A: lewat GitHub (disarankan, otomatis update)
1. Buat repositori baru di github.com, misalnya `benteng-jaringan` (Public atau Private).
2. Unggah seluruh isi folder ini ke repositori (tombol **Add file → Upload files**, seret semua file & folder, lalu **Commit**).
   Atau dari terminal VS Code:
   ```bash
   cd benteng-jaringan
   git remote add origin https://github.com/USERNAME/benteng-jaringan.git
   git push -u origin main
   ```
3. Masuk ke **vercel.com** dengan akun GitHub → **Add New… → Project** → pilih repo `benteng-jaringan` → **Import**.
4. Framework Preset: **Other**. Build Command & Output Directory: biarkan kosong. Klik **Deploy**.
5. Selesai. Alamatnya seperti `https://benteng-jaringan.vercel.app`. Pendekkan dengan s.id untuk murid.

Setiap kali file di GitHub diubah (misalnya `js/config.js`), Vercel otomatis memperbarui situs dalam ±1 menit.

### Cara B: lewat terminal (Vercel CLI)
```bash
cd benteng-jaringan
npx vercel          # pertama kali: login & jawab pertanyaan (semua default)
npx vercel --prod   # terbitkan ke alamat produksi
```

> Ganti nama situs: Vercel → Project → Settings → Domains → ubah `benteng-jaringan.vercel.app`
> atau sambungkan subdomain sendiri, misalnya `benteng.lms-sman22mks.my.id`.

---

## Langkah 2 · Sambungkan Google Sheets (opsional, untuk rekap nilai)

Tanpa langkah ini LMS tetap jalan, tetapi nilai hanya tersimpan di HP/komputer masing-masing murid
(murid bisa mencetak Rapor Saya). Forum, papan peringkat kelas, dan Rekap Guru membutuhkan langkah ini.

1. Buka **sheets.new** dengan akun belajar.id, beri nama `Rekap Benteng Jaringan`.
2. Menu **Ekstensi → Apps Script**. Hapus isi `Code.gs`, tempel seluruh isi `apps-script/Code.gs`.
3. Pada baris `const PIN_GURU = "ganti-pin-ini";` ganti dengan PIN rahasia Bapak/Ibu. Simpan (Ctrl+S).
4. Pilih fungsi **setup** di toolbar → **Jalankan** → izinkan akses (Lanjutan → Buka proyek). Akan terbentuk sheet *Nilai*, *Forum*, *Rubrik*.
5. **Terapkan → Deployment baru** → ikon roda → **Aplikasi web**:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
   → **Terapkan** → salin **URL aplikasi web** (berakhiran `/exec`).
   > Bila akun belajar.id tidak menampilkan pilihan "Siapa saja" (dibatasi admin domain), pakai akun Gmail pribadi untuk langkah 1–5.
6. Buka `js/config.js`, tempel URL tadi:
   ```js
   apiUrl: "https://script.google.com/macros/s/XXXX/exec",
   ```
   Commit/push ke GitHub (atau `npx vercel --prod` lagi).
7. Buka `https://alamat-situs/#/guru`, masukkan PIN. Dari halaman ini Bapak/Ibu bisa membuka bagian materi bertahap
   (setelah `setup`, yang terbuka baru Bagian 1).

**Mengubah kode Apps Script** setelahnya: Terapkan → Kelola deployment → ikon pensil → Versi: *Versi baru* → Terapkan (URL tetap sama).

**Moderasi forum:** di sheet *Forum*, ubah kolom *Tampil* menjadi `FALSE` untuk menyembunyikan tulisan.

---

## Pengaturan yang sering diubah (`js/config.js`)

| Kunci | Fungsi |
|---|---|
| `daftarKelas` | Daftar rombel di halaman masuk |
| `kkm` | Batas tuntas post-test (75) |
| `video` | Tautan YouTube per bagian materi |
| `tautan.bahanAjarPdf`, `googleClassroom`, `blooket` | Tombol pintasan di beranda dan materi |
| `kunciBerurutan` | `true` = bagian berikutnya terbuka setelah checkpoint lulus |
| `bagianTerbuka` | Bagian yang dibuka bila tidak memakai Google Sheets |

Isi materi, soal, dan glosarium ada di `js/data.js`.

## Mencoba di komputer sendiri
```bash
cd benteng-jaringan
python -m http.server 8000     # lalu buka http://localhost:8000
```

## Catatan
- Identitas murid hanya nama + kelas + absen (tanpa login Google), cukup untuk penggunaan kelas.
  Nilai pre-test yang dicatat adalah percobaan pertama; aktivitas lain mencatat nilai terbaik.
- Router di Lab Simulasi bersifat fiktif. Murid juga diarahkan ke emulator resmi TP-Link untuk pengayaan.
- Data rekap guru diambil dengan PIN; PIN tersimpan di Apps Script (server), tidak terlihat di kode situs.
