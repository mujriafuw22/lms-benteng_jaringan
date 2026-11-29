/* =========================================================
   PENGATURAN LMS BENTENG JARINGAN
   Bapak/Ibu cukup mengubah file ini. Setelah disimpan dan
   di-push ke GitHub, Vercel otomatis memperbarui situs.
   ========================================================= */
window.BJ_CONFIG = {
  namaKarya: "Benteng Jaringan",
  subjudul: "LMS Keamanan Jaringan Kelas XI",
  sekolah: "SMAN 18 Makassar",
  guru: "Sri Mulyani, S.Pd.,Gr",
  mapel: "Informatika · Fase F · TP 2.5",
  tahunAjaran: "Semester Ganjil 2026/2027",

  // Daftar rombel yang muncul saat murid masuk (boleh diubah)
  daftarKelas: ["XI-1", "XI-2", "XI-3", "XI-4", "XI-5", "XI-6", "XI-7", "XI-8"],

  // Kriteria ketuntasan
  kkm: 75,

  // URL Web App Google Apps Script (lihat README, langkah 2).
  // Kosongkan "" bila belum memakai Google Sheets: nilai hanya tersimpan di HP/komputer murid.
  apiUrl: "https://docs.google.com/spreadsheets/d/1ZZ7dxU0lYy8vCSmoG8Mh2nRs_0tduIq6hFOtMbL0z5Y/edit",

  // Jumlah bagian materi yang dibuka (1–5). Bila apiUrl diisi,
  // guru bisa mengubahnya langsung dari halaman Rekap Guru tanpa deploy ulang.
  bagianTerbuka: 5,

  // true = bagian berikutnya baru terbuka setelah checkpoint bagian sebelumnya lulus
  kunciBerurutan: true,

  // Tautan video YouTube per bagian materi (tempel tautan biasa, contoh:
  // "https://www.youtube.com/watch?v=XXXXXXXXXXX"). Kosongkan bila belum ada.
  video: {
    1: "",
    2: "",
    3: "",
    4: "",
    5: ""
  },

  // Tautan pendukung (opsional)
  tautan: {
    bahanAjarPdf: "",          // PDF bahan ajar 5 bagian (Google Drive)
    googleClassroom: "",       // kelas Google Classroom
    blooket: "",               // kuis Blooket
    emulatorRouter: "https://www.tp-link.com/support/emulator/"
  }
};
