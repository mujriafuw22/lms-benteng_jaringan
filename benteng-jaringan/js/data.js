/* =========================================================
   ISI MATERI, SOAL, GLOSARIUM, STUDI KASUS, AUDIT
   ========================================================= */
window.BJ_DATA = {};

/* ---------- PETA BELAJAR ---------- */
BJ_DATA.peta = [
  { no: 1, judul: "Masuk & Peta Belajar", ket: "Isi nama dan kelas, pahami jalur belajar.", link: "#/" },
  { no: 2, judul: "Pre-test Diagnostik", ket: "12 soal untuk memotret pemahaman awal dan miskonsepsi.", link: "#/pretest" },
  { no: 3, judul: "Ruang Materi (5 bagian)", ket: "Baca, tonton, lalu lulus checkpoint tiap bagian.", link: "#/materi" },
  { no: 4, judul: "Lab Simulasi Router", ket: "Amankan panel router tiruan tanpa takut salah.", link: "#/lab" },
  { no: 5, judul: "Kuis Luruskan Pemahaman & Tantangan Sandi", ket: "Benar/Salah + alasan, lalu pecahkan sandi geser.", link: "#/kuis" },
  { no: 6, judul: "Studi Kasus & Audit Wi-Fi Rumah", ket: "Analisis Wi-Fi warung kopi, audit jaringan di rumah.", link: "#/kasus" },
  { no: 7, judul: "Post-test & Angket", ket: "Ukur kemajuan, dapatkan remedial atau pengayaan.", link: "#/posttest" }
];

/* ---------- MATERI 5 BAGIAN ---------- */
BJ_DATA.materi = [
  {
    id: 1,
    judul: "Ancaman & Segitiga C-I-A",
    tp: "TP 1",
    ringkas: "Apa yang dilindungi keamanan jaringan, dan dari apa.",
    isi: `
<p class="lead">Bayangkan jaringan sebagai <b>benteng</b>. Di dalamnya ada harta: foto, chat, akun media sosial, saldo dompet digital. Keamanan jaringan adalah semua upaya menjaga harta itu tetap aman ketika data berpindah dari satu perangkat ke perangkat lain.</p>

<h3>Tiga tujuan keamanan: C-I-A</h3>
<div class="cia">
  <div class="cia-item c"><span class="cia-huruf">C</span><b>Kerahasiaan</b><small>Confidentiality</small><p>Hanya orang berhak yang bisa membaca data.</p><em>Contoh: chat WhatsApp tidak bisa dibaca orang lain di Wi-Fi yang sama.</em></div>
  <div class="cia-item i"><span class="cia-huruf">I</span><b>Keutuhan</b><small>Integrity</small><p>Data tidak diubah tanpa izin selama dikirim atau disimpan.</p><em>Contoh: nominal transfer Rp50.000 tidak berubah menjadi Rp500.000 di tengah jalan.</em></div>
  <div class="cia-item a"><span class="cia-huruf">A</span><b>Ketersediaan</b><small>Availability</small><p>Layanan dan data bisa diakses saat dibutuhkan.</p><em>Contoh: situs ujian daring tetap bisa dibuka saat jam ujian.</em></div>
</div>

<h3>Ancaman yang paling sering terjadi</h3>
<table class="tabel">
<thead><tr><th>Ancaman</th><th>Cara kerja singkat</th><th>Aspek yang diserang</th></tr></thead>
<tbody>
<tr><td><b>Penyadapan</b> (sniffing, man-in-the-middle)</td><td>Penyerang "menguping" data yang lewat di jaringan, terutama yang tidak dienkripsi.</td><td>Kerahasiaan</td></tr>
<tr><td><b>Akses tak sah</b></td><td>Orang yang tidak berhak masuk ke jaringan atau ke panel router, misalnya karena kata sandi lemah.</td><td>Kerahasiaan, Keutuhan</td></tr>
<tr><td><b>Malware</b> (virus, trojan, ransomware)</td><td>Program jahat yang mencuri data, merusak, atau mengunci file lalu meminta tebusan.</td><td>Semua aspek</td></tr>
<tr><td><b>Pencurian identitas</b> (phishing)</td><td>Korban dipancing memasukkan kata sandi atau kode OTP di halaman palsu.</td><td>Kerahasiaan</td></tr>
<tr><td><b>Evil twin</b></td><td>Penyerang membuat Wi-Fi palsu dengan nama mirip Wi-Fi asli agar korban tersambung ke sana.</td><td>Kerahasiaan, Keutuhan</td></tr>
<tr><td><b>DoS</b> (Denial of Service)</td><td>Layanan dibanjiri permintaan palsu sampai tidak bisa melayani pengguna asli.</td><td>Ketersediaan</td></tr>
</tbody></table>

<div class="kotak analogi"><b>Analogi benteng</b><br>Tembok dan gerbang menjaga <i>siapa</i> yang boleh masuk (akses). Surat yang dikirim keluar benteng dimasukkan ke peti bergembok (kerahasiaan) dan disegel lilin (keutuhan, segel rusak berarti isinya diutak-atik). Jembatan benteng harus tetap bisa dilewati warga (ketersediaan).</div>

<div class="kotak ingat"><b>Ingat</b><br>Satu ancaman bisa menyerang lebih dari satu aspek. Saat menganalisis kasus, tanyakan: <i>apa yang bocor, apa yang diubah, apa yang terhenti?</i></div>
`,
    checkpoint: [
      { t: "Seseorang mengubah isi pesanan daring dari 1 barang menjadi 10 barang sebelum pesanan diterima penjual. Aspek C-I-A yang dilanggar adalah...", o: ["Kerahasiaan", "Keutuhan", "Ketersediaan", "Autentikasi"], k: 1, p: "Data diubah tanpa izin = keutuhan (integrity) dilanggar." },
      { t: "Situs PPDB tidak bisa dibuka karena dibanjiri jutaan permintaan palsu. Ancaman ini disebut...", o: ["Phishing", "Penyadapan", "DoS (Denial of Service)", "Evil twin"], k: 2, p: "DoS membanjiri layanan sehingga ketersediaan terganggu." },
      { t: "Rani tersambung ke Wi-Fi bernama \"Kafe_Free\" yang ternyata dibuat penyerang dengan nama mirip Wi-Fi asli \"Kafe-Free\". Ancaman ini adalah...", o: ["Evil twin", "Ransomware", "DoS", "Firewall"], k: 0, p: "Evil twin = Wi-Fi palsu yang meniru nama jaringan asli." }
    ]
  },
  {
    id: 2,
    judul: "Tiga Pilar: Enkripsi, Autentikasi, Firewall",
    tp: "TP 2",
    ringkas: "Tiga lapisan pertahanan dan peran masing-masing.",
    isi: `
<p class="lead">Keamanan jaringan tidak bergantung pada satu alat. Ada tiga pilar yang bekerja bersama, dan masing-masing menjawab pertanyaan yang berbeda.</p>

<div class="pilar">
  <div class="pilar-item"><div class="pilar-ikon">🔐</div><b>Enkripsi</b><small>"Kalau disadap, bisakah dibaca?"</small><p>Mengubah data asli (<i>plaintext</i>) menjadi data acak (<i>ciphertext</i>) memakai <b>kunci</b>. Tanpa kunci, data yang tersadap hanya berupa huruf acak.</p><em>Contoh: HTTPS di peramban, WPA2/WPA3 pada Wi-Fi, enkripsi end-to-end di WhatsApp.</em></div>
  <div class="pilar-item"><div class="pilar-ikon">🪪</div><b>Autentikasi</b><small>"Benarkah kamu yang kamu akui?"</small><p>Membuktikan identitas sebelum diberi akses. Buktinya bisa berupa:</p><ul><li>sesuatu yang <b>diketahui</b> (kata sandi, PIN)</li><li>sesuatu yang <b>dimiliki</b> (HP penerima OTP, kunci keamanan)</li><li>sesuatu yang <b>melekat</b> (sidik jari, wajah)</li></ul><em>Memakai dua jenis bukti sekaligus disebut autentikasi dua langkah (2FA).</em></div>
  <div class="pilar-item"><div class="pilar-ikon">🧱</div><b>Firewall</b><small>"Boleh lewat atau tidak?"</small><p>Penjaga gerbang yang menyaring lalu lintas jaringan berdasarkan <b>aturan</b>: alamat asal/tujuan, port, dan protokol. Lalu lintas yang tidak sesuai aturan ditolak.</p><em>Contoh: router menolak semua koneksi dari internet yang tidak diminta perangkat di dalam rumah.</em></div>
</div>

<h3>Cara kerja enkripsi, versi sederhana</h3>
<div class="alur-enkripsi">
  <span class="kotak-kecil">HALO</span><span class="panah">→ kunci: geser 3 →</span><span class="kotak-kecil acak">KDOR</span><span class="panah">→ kunci: geser 3 →</span><span class="kotak-kecil">HALO</span>
</div>
<p>Contoh di atas adalah <b>sandi geser</b> (sandi Caesar). Mudah dipecahkan karena kuncinya hanya 25 kemungkinan. Enkripsi modern seperti AES memakai kunci 128–256 bit: jumlah kemungkinannya lebih dari 10<sup>38</sup>, sehingga mustahil ditebak satu per satu. Coba sendiri di menu <a href="#/sandi">Tantangan Sandi</a>.</p>

<h3>Pilar mana untuk masalah apa?</h3>
<table class="tabel">
<thead><tr><th>Situasi</th><th>Pilar utama</th></tr></thead>
<tbody>
<tr><td>Data login dikirim lewat Wi-Fi publik dan bisa disadap</td><td>Enkripsi (HTTPS, WPA2/WPA3)</td></tr>
<tr><td>Tetangga mencoba masuk ke Wi-Fi rumah</td><td>Autentikasi (kata sandi Wi-Fi kuat)</td></tr>
<tr><td>Ada pihak di internet yang mencoba mengakses kamera CCTV rumah</td><td>Firewall (blokir akses masuk)</td></tr>
<tr><td>Akun Instagram dicoba masuk dari HP orang lain</td><td>Autentikasi (2FA)</td></tr>
</tbody></table>

<div class="kotak miskonsepsi"><b>Luruskan pemahaman</b><br>❌ "Firewall sama dengan antivirus."<br>✅ Firewall menyaring <i>lalu lintas jaringan</i> di gerbang. Antivirus memeriksa <i>file dan program</i> di dalam perangkat. Keduanya saling melengkapi, bukan saling menggantikan.</div>
`,
    checkpoint: [
      { t: "Data yang tersadap di Wi-Fi publik tetap tidak bisa dibaca penyerang. Pilar yang bekerja adalah...", o: ["Firewall", "Enkripsi", "Autentikasi", "Ketersediaan"], k: 1, p: "Enkripsi membuat data tersadap tidak bermakna tanpa kunci." },
      { t: "Login memakai kata sandi lalu memasukkan kode OTP dari SMS adalah contoh...", o: ["Enkripsi end-to-end", "Firewall berlapis", "Autentikasi dua langkah", "Sandi geser"], k: 2, p: "Dua bukti berbeda: yang diketahui (kata sandi) + yang dimiliki (HP penerima OTP)." },
      { t: "Pernyataan yang BENAR tentang firewall adalah...", o: ["Firewall menghapus virus dari flashdisk", "Firewall menyaring lalu lintas jaringan berdasarkan aturan", "Firewall mengenkripsi seluruh isi hard disk", "Firewall membuat kata sandi otomatis"], k: 1, p: "Firewall bekerja di gerbang jaringan dengan aturan izinkan/tolak." }
    ]
  },
  {
    id: 3,
    judul: "Pengamanan Wi-Fi",
    tp: "TP 3",
    ringkas: "Protokol, kata sandi, dan pengaturan router yang benar.",
    isi: `
<p class="lead">Wi-Fi memancarkan data lewat udara, sehingga siapa pun dalam jangkauan sinyal bisa "mendengar". Karena itu, pengaturan router menentukan seberapa kuat benteng rumahmu.</p>

<h3>Perjalanan protokol keamanan Wi-Fi</h3>
<div class="tangga">
  <div class="anak-tangga t0"><b>Open</b><span>Tanpa sandi, tanpa enkripsi. Semua data bisa disadap.</span></div>
  <div class="anak-tangga t1"><b>WEP (1997)</b><span>Enkripsinya sudah rusak; bisa dibobol dalam hitungan menit. Jangan dipakai.</span></div>
  <div class="anak-tangga t2"><b>WPA (TKIP)</b><span>Tambalan sementara untuk WEP. Sudah usang.</span></div>
  <div class="anak-tangga t3"><b>WPA2 (AES)</b><span>Masih layak bila kata sandinya kuat. Pilih enkripsi <b>AES</b>, bukan TKIP.</span></div>
  <div class="anak-tangga t4"><b>WPA3 (SAE)</b><span>Paling kuat saat ini. Lebih tahan terhadap penebakan kata sandi berulang.</span></div>
</div>

<h3>Enam langkah mengamankan router</h3>
<ol class="langkah">
  <li><b>Pakai WPA3</b>, atau WPA2-AES bila perangkat lama belum mendukung WPA3. Hindari WEP dan "Open".</li>
  <li><b>Buat kata sandi Wi-Fi yang kuat</b>: minimal 12 karakter, gabungan huruf besar, kecil, angka, simbol. Frasa sandi seperti <code>Kopi-Susu_Pagi#2026</code> mudah diingat tapi sulit ditebak.</li>
  <li><b>Ganti kredensial admin bawaan.</b> Banyak router keluar pabrik dengan <code>admin/admin</code>. Siapa pun yang tersambung bisa mengubah pengaturan bila ini tidak diganti.</li>
  <li><b>Matikan WPS.</b> PIN WPS hanya 8 digit dan bisa ditebak dengan <i>brute force</i>.</li>
  <li><b>Perbarui firmware.</b> Pembaruan menambal celah keamanan yang ditemukan produsen.</li>
  <li><b>Matikan manajemen jarak jauh</b> (remote management) agar panel router tidak bisa dibuka dari internet.</li>
</ol>

<div class="kotak miskonsepsi"><b>Luruskan pemahaman</b><br>
❌ "Wi-Fi yang sudah bersandi pasti aman." ✅ Sandi lemah, protokol WEP, atau admin bawaan tetap bisa ditembus.<br>
❌ "Menyembunyikan SSID sudah cukup." ✅ Nama jaringan tetap ikut terkirim saat perangkat tersambung, dan aplikasi pemindai bisa menemukannya. Menyembunyikan SSID bukan pengganti enkripsi.<br>
❌ "Filter alamat MAC membuat jaringan kebal." ✅ Alamat MAC bisa dipalsukan (MAC spoofing).</div>

<h3>Saat memakai Wi-Fi publik</h3>
<ul class="cek">
  <li>Pastikan nama jaringan resmi: tanyakan langsung ke petugas.</li>
  <li>Pastikan alamat situs diawali <code>https://</code>. Ingat: HTTPS mengamankan jalur, bukan menjamin situsnya jujur.</li>
  <li>Tunda transaksi perbankan; gunakan data seluler bila perlu.</li>
  <li>Matikan fitur "sambung otomatis" ke Wi-Fi terbuka.</li>
</ul>
`,
    checkpoint: [
      { t: "Protokol keamanan Wi-Fi yang paling kuat untuk dipilih saat ini adalah...", o: ["WEP", "WPA-TKIP", "WPA2-AES", "WPA3-SAE"], k: 3, p: "WPA3 dengan SAE lebih tahan terhadap penebakan kata sandi dibanding WPA2." },
      { t: "Mengapa fitur WPS sebaiknya dimatikan?", o: ["Membuat sinyal Wi-Fi lemah", "PIN WPS bisa ditebak dengan brute force", "WPS menghapus firmware", "WPS hanya untuk kabel LAN"], k: 1, p: "PIN WPS pendek dan bisa ditebak berulang-ulang." },
      { t: "Kata sandi Wi-Fi yang paling kuat adalah...", o: ["12345678", "smanegeri22", "P@ssw0rd", "Pisang-Epe_Losari#7"], k: 3, p: "Panjang (19 karakter), gabungan jenis karakter, bukan kata umum." }
    ]
  },
  {
    id: 4,
    judul: "Pengamanan Kabel & Perangkat",
    tp: "TP 3–4",
    ringkas: "Kabel juga bisa ditembus: jaga fisik, segmen, dan perangkat.",
    isi: `
<p class="lead">Jaringan kabel (LAN) memang tidak memancarkan sinyal ke udara. Tapi "tidak terpancar" bukan berarti "pasti aman".</p>

<div class="kotak miskonsepsi"><b>Luruskan pemahaman</b><br>❌ "Jaringan kabel pasti aman."<br>✅ Siapa pun yang bisa mencolokkan kabel ke port LAN atau switch yang terbuka bisa masuk ke jaringan. Perangkat yang sudah terinfeksi malware di dalam jaringan juga bisa menyerang perangkat lain lewat kabel.</div>

<h3>Lapisan pengamanan jaringan kabel</h3>
<table class="tabel">
<thead><tr><th>Lapisan</th><th>Langkah</th></tr></thead>
<tbody>
<tr><td><b>Fisik</b></td><td>Router, switch, dan server disimpan di rak atau ruang terkunci. Port LAN di dinding yang tidak dipakai dinonaktifkan. Kabel diberi label agar sambungan asing mudah dikenali.</td></tr>
<tr><td><b>Akses port</b></td><td><i>Port security</i> pada switch: hanya perangkat terdaftar yang boleh memakai port tertentu.</td></tr>
<tr><td><b>Segmentasi</b></td><td>Jaringan dipisah menjadi beberapa bagian (VLAN atau jaringan tamu). Contoh: komputer guru, lab murid, dan CCTV tidak berada di satu jaringan yang sama.</td></tr>
<tr><td><b>Pemantauan</b></td><td>Daftar perangkat yang tersambung diperiksa rutin. Perangkat tak dikenal segera diblokir.</td></tr>
</tbody></table>

<h3>Mengamankan perangkat (endpoint)</h3>
<ul class="cek">
  <li>Perbarui sistem operasi dan aplikasi secara rutin.</li>
  <li>Aktifkan antivirus dan firewall bawaan sistem operasi.</li>
  <li>Kunci layar dengan PIN, pola, atau sidik jari.</li>
  <li>Jangan mencolokkan flashdisk yang tidak dikenal.</li>
  <li>Pasang aplikasi hanya dari toko resmi (Play Store, App Store).</li>
  <li>Logout dari akun di komputer bersama (lab, warnet).</li>
</ul>

<div class="kotak analogi"><b>Analogi benteng</b><br>Segmentasi seperti membagi benteng menjadi beberapa ruangan berpintu. Bila satu ruangan dibobol, penyusup tidak otomatis bisa masuk ke ruang harta.</div>
`,
    checkpoint: [
      { t: "Alasan jaringan kabel TIDAK otomatis aman adalah...", o: ["Kabel memancarkan sinyal radio", "Orang bisa mencolok ke port terbuka dan perangkat terinfeksi bisa menyerang dari dalam", "Kabel tidak bisa dienkripsi", "Kabel selalu lebih lambat dari Wi-Fi"], k: 1, p: "Akses fisik dan ancaman dari dalam tetap ada pada jaringan kabel." },
      { t: "Memisahkan jaringan komputer guru, lab murid, dan CCTV disebut...", o: ["Segmentasi jaringan", "Enkripsi", "Phishing", "Port forwarding"], k: 0, p: "Segmentasi (misalnya VLAN) membatasi penyebaran serangan." },
      { t: "Kebiasaan yang paling tepat saat memakai komputer lab bersama adalah...", o: ["Menyimpan kata sandi di peramban", "Logout dari semua akun setelah selesai", "Mematikan antivirus agar cepat", "Mencolokkan flashdisk temuan"], k: 1, p: "Logout mencegah akun dipakai orang berikutnya." }
    ]
  },
  {
    id: 5,
    judul: "Studi Kasus: Cara Menganalisis Risiko",
    tp: "TP 4",
    ringkas: "Langkah sistematis dari masalah ke rekomendasi.",
    isi: `
<p class="lead">Seorang analis keamanan tidak langsung menebak solusi. Ia mengikuti langkah yang runtut agar rekomendasinya tepat sasaran.</p>

<h3>Lima langkah analisis risiko</h3>
<ol class="langkah">
  <li><b>Aset</b>: apa yang berharga? (data pelanggan, akun bank, CCTV, komputer kasir)</li>
  <li><b>Ancaman</b>: siapa atau apa yang bisa merugikan? (penyadap, evil twin, malware)</li>
  <li><b>Kerentanan</b>: celah apa yang ada? (Wi-Fi terbuka, admin bawaan, WPS menyala)</li>
  <li><b>Risiko</b> = kemungkinan × dampak.</li>
  <li><b>Rekomendasi</b>: langkah pengamanan yang konkret, diurutkan dari risiko tertinggi.</li>
</ol>

<h3>Matriks risiko</h3>
<div class="matriks">
  <div class="mx-label kiri">Kemungkinan</div>
  <div class="mx-grid">
    <div class="mx s">Sedang</div><div class="mx t">Tinggi</div><div class="mx t">Tinggi</div>
    <div class="mx r">Rendah</div><div class="mx s">Sedang</div><div class="mx t">Tinggi</div>
    <div class="mx r">Rendah</div><div class="mx r">Rendah</div><div class="mx s">Sedang</div>
  </div>
  <div class="mx-label bawah">Dampak →</div>
</div>
<p>Contoh: router dengan kredensial <code>admin/admin</code> di Wi-Fi terbuka → kemungkinan <b>tinggi</b> (siapa pun bisa mencoba), dampak <b>tinggi</b> (penyerang bisa mengubah semua pengaturan) → risiko <b>tinggi</b>, harus diatasi lebih dulu.</p>

<h3>Rekomendasi yang baik itu...</h3>
<ul class="cek">
  <li><b>Spesifik</b>: "ganti mode keamanan ke WPA3" lebih baik dari "amankan Wi-Fi".</li>
  <li><b>Terhubung ke risiko</b>: setiap rekomendasi menjawab satu kerentanan.</li>
  <li><b>Bisa dilakukan</b> oleh pemilik jaringan dengan sumber daya yang ada.</li>
  <li><b>Berurutan</b>: risiko tertinggi diatasi lebih dulu.</li>
</ul>

<div class="kotak ingat"><b>Etika</b><br>Analisis dan audit hanya dilakukan pada jaringan milik sendiri atau atas izin pemiliknya. Mencoba masuk ke jaringan orang lain tanpa izin adalah pelanggaran hukum (UU ITE).</div>
<p>Setelah lulus checkpoint ini, lanjutkan ke menu <a href="#/kasus">Studi Kasus & Audit Wi-Fi Rumah</a>.</p>
`,
    checkpoint: [
      { t: "Rumus sederhana menentukan tingkat risiko adalah...", o: ["Aset + ancaman", "Kemungkinan × dampak", "Kerentanan − rekomendasi", "Jumlah perangkat × kecepatan"], k: 1, p: "Risiko dinilai dari seberapa mungkin terjadi dan seberapa besar akibatnya." },
      { t: "Rekomendasi pengamanan yang paling baik (spesifik) adalah...", o: ["Wi-Fi harus aman", "Hati-hati saat internetan", "Ganti mode keamanan Wi-Fi ke WPA3 dan buat kata sandi minimal 12 karakter", "Jangan pakai internet"], k: 2, p: "Rekomendasi yang spesifik bisa langsung dilaksanakan dan diperiksa." },
      { t: "Sikap yang sesuai etika saat melakukan audit keamanan Wi-Fi adalah...", o: ["Mencoba masuk Wi-Fi tetangga untuk latihan", "Hanya mengaudit jaringan sendiri atau atas izin pemilik", "Menyebarkan kata sandi Wi-Fi sekolah", "Mengganti pengaturan router warung tanpa izin"], k: 1, p: "Audit tanpa izin melanggar hukum dan etika." }
    ]
  }
];

/* ---------- GLOSARIUM ---------- */
BJ_DATA.glosarium = [
  ["AES", "Advanced Encryption Standard; algoritma enkripsi modern yang dipakai WPA2/WPA3 dan HTTPS."],
  ["Autentikasi", "Proses membuktikan identitas pengguna sebelum diberi akses."],
  ["Autentikasi dua langkah (2FA)", "Login memakai dua jenis bukti, misalnya kata sandi dan kode OTP."],
  ["Brute force", "Menebak kata sandi atau PIN dengan mencoba semua kemungkinan satu per satu."],
  ["Ciphertext", "Data yang sudah dienkripsi sehingga tampak acak."],
  ["DoS", "Denial of Service; serangan yang membanjiri layanan sampai tidak bisa diakses."],
  ["Enkripsi", "Mengubah data asli menjadi data acak memakai kunci agar tidak bisa dibaca pihak lain."],
  ["Evil twin", "Titik akses Wi-Fi palsu yang meniru nama Wi-Fi asli untuk menjebak korban."],
  ["Firewall", "Penyaring lalu lintas jaringan yang mengizinkan atau menolak koneksi berdasarkan aturan."],
  ["Firmware", "Perangkat lunak yang tertanam di router; perlu diperbarui untuk menambal celah."],
  ["HTTPS", "Versi aman HTTP; jalur antara peramban dan situs dienkripsi."],
  ["Kredensial bawaan", "Username dan kata sandi pabrik, misalnya admin/admin, yang wajib diganti."],
  ["MAC address", "Alamat fisik kartu jaringan; bisa dipalsukan sehingga filter MAC bukan pengaman utama."],
  ["Malware", "Program jahat: virus, worm, trojan, spyware, ransomware."],
  ["Man-in-the-middle", "Penyerang menyusup di antara dua pihak yang berkomunikasi untuk menyadap atau mengubah data."],
  ["Phishing", "Penipuan yang memancing korban memasukkan data rahasia di halaman atau pesan palsu."],
  ["Plaintext", "Data asli sebelum dienkripsi."],
  ["Ransomware", "Malware yang mengunci file lalu meminta tebusan."],
  ["Remote management", "Fitur membuka panel router dari internet; sebaiknya dimatikan."],
  ["SAE", "Simultaneous Authentication of Equals; metode jabat tangan WPA3 yang tahan penebakan offline."],
  ["Segmentasi jaringan", "Memecah jaringan menjadi beberapa bagian (misalnya VLAN) agar serangan tidak menyebar."],
  ["SSID", "Nama jaringan Wi-Fi."],
  ["TKIP", "Metode enkripsi lama pada WPA; sudah usang, pilih AES."],
  ["WEP", "Protokol keamanan Wi-Fi lama yang sudah rusak; jangan dipakai."],
  ["WPA2 / WPA3", "Protokol keamanan Wi-Fi modern; WPA3 paling kuat saat ini."],
  ["WPS", "Wi-Fi Protected Setup; tombol/PIN untuk sambung cepat, rentan brute force."]
];

/* ---------- PRE-TEST & POST-TEST (diagnostik dua tingkat: jawaban + keyakinan) ---------- */
BJ_DATA.tes = [
  { b: 3, jenis: "bs", t: "Wi-Fi yang sudah memakai kata sandi pasti aman.", k: false, p: "Kata sandi lemah, protokol WEP, atau admin bawaan tetap bisa ditembus." },
  { b: 3, jenis: "bs", t: "Menyembunyikan SSID (nama Wi-Fi) sudah cukup untuk mencegah orang lain menemukan jaringan.", k: false, p: "SSID tetap terkirim saat perangkat tersambung; aplikasi pemindai bisa menemukannya." },
  { b: 4, jenis: "bs", t: "Jaringan kabel pasti aman karena datanya tidak dipancarkan lewat udara.", k: false, p: "Port terbuka dan perangkat terinfeksi di dalam jaringan tetap menjadi ancaman." },
  { b: 1, jenis: "pg", t: "Nominal transfer diubah di tengah jalan sebelum sampai ke bank. Aspek yang dilanggar adalah...", o: ["Kerahasiaan", "Keutuhan", "Ketersediaan", "Kecepatan"], k: 1, p: "Data diubah tanpa izin = keutuhan." },
  { b: 1, jenis: "pg", t: "Server rapor daring tidak bisa diakses karena dibanjiri permintaan palsu. Aspek yang terganggu adalah...", o: ["Kerahasiaan", "Keutuhan", "Ketersediaan", "Autentikasi"], k: 2, p: "Layanan tidak tersedia = ketersediaan terganggu (serangan DoS)." },
  { b: 3, jenis: "pg", t: "Protokol keamanan Wi-Fi paling kuat saat ini adalah...", o: ["WEP", "WPA-TKIP", "WPA2-AES", "WPA3"], k: 3, p: "WPA3 dengan SAE paling kuat." },
  { b: 2, jenis: "pg", t: "Fungsi utama firewall adalah...", o: ["Menghapus virus di file", "Menyaring lalu lintas jaringan berdasarkan aturan", "Mempercepat internet", "Membuat cadangan data"], k: 1, p: "Firewall = penjaga gerbang berbasis aturan." },
  { b: 2, jenis: "bs", t: "Firewall dan antivirus adalah hal yang sama.", k: false, p: "Firewall menyaring lalu lintas jaringan; antivirus memeriksa file dan program." },
  { b: 3, jenis: "pg", t: "Kata sandi Wi-Fi yang paling kuat adalah...", o: ["12345678", "sman22makassar", "P@ssw0rd", "Kopi-Susu_Pagi#2026"], k: 3, p: "Panjang, gabungan jenis karakter, bukan kata umum." },
  { b: 3, jenis: "bs", t: "Fitur WPS sebaiknya dinonaktifkan karena PIN-nya dapat ditebak dengan brute force.", k: true, p: "PIN WPS pendek dan rentan ditebak berulang." },
  { b: 2, jenis: "pg", t: "Enkripsi terutama melindungi aspek...", o: ["Kerahasiaan", "Ketersediaan", "Kecepatan", "Kapasitas"], k: 0, p: "Data yang tersadap tidak bisa dibaca tanpa kunci." },
  { b: 3, jenis: "pg", t: "Di Wi-Fi warung kopi, tindakan paling aman sebelum login ke akun bank adalah...", o: ["Langsung login karena Wi-Fi gratis", "Memastikan nama Wi-Fi resmi dan situs HTTPS, atau menunda dan memakai data seluler", "Mematikan antivirus", "Membagikan kata sandi ke teman"], k: 1, p: "Waspada evil twin dan penyadapan; tunda transaksi sensitif." }
];

/* ---------- KUIS LURUSKAN PEMAHAMAN (dua tingkat: B/S + alasan) ---------- */
BJ_DATA.miskonsepsi = [
  { t: "Wi-Fi yang sudah berkata sandi pasti aman.", k: false,
    a: ["Karena kata sandi selalu dienkripsi oleh router", "Karena sandi lemah, WEP, atau admin bawaan masih bisa ditembus", "Karena Wi-Fi tidak bisa disadap"], ak: 1 },
  { t: "Menyembunyikan SSID sudah cukup untuk mengamankan Wi-Fi.", k: false,
    a: ["SSID tetap terkirim saat perangkat tersambung dan bisa ditemukan pemindai", "SSID yang tersembunyi otomatis memakai WPA3", "Menyembunyikan SSID memperlambat penyusup"], ak: 0 },
  { t: "Jaringan kabel pasti aman.", k: false,
    a: ["Kabel lebih cepat dari Wi-Fi", "Kabel selalu dienkripsi", "Port terbuka bisa dicolok orang lain dan malware bisa menyebar dari dalam"], ak: 2 },
  { t: "Situs dengan ikon gembok (HTTPS) pasti situs yang terpercaya.", k: false,
    a: ["HTTPS hanya mengenkripsi jalur; situs phishing pun bisa memakai HTTPS", "Ikon gembok hanya hiasan", "HTTPS hanya untuk situs pemerintah"], ak: 0 },
  { t: "Filter alamat MAC membuat jaringan kebal dari penyusup.", k: false,
    a: ["MAC address selalu berubah setiap hari", "Alamat MAC bisa dipalsukan (MAC spoofing)", "Filter MAC hanya untuk jaringan kabel"], ak: 1 },
  { t: "Firewall bisa menggantikan antivirus.", k: false,
    a: ["Firewall menyaring lalu lintas jaringan, sedangkan antivirus memeriksa file dan program", "Firewall lebih mahal", "Antivirus hanya untuk HP"], ak: 0 },
  { t: "Mode penyamaran (incognito) membuat aktivitas saya tidak bisa dilihat di Wi-Fi publik.", k: false,
    a: ["Incognito mengenkripsi seluruh Wi-Fi", "Incognito hanya tidak menyimpan riwayat di perangkat sendiri", "Incognito memblokir semua penyadap"], ak: 1 },
  { t: "WPA3 lebih tahan terhadap penebakan kata sandi dibanding WPA2.", k: true,
    a: ["Karena WPA3 memakai jabat tangan SAE yang tidak bisa ditebak secara offline", "Karena WPA3 tidak memakai kata sandi", "Karena WPA3 menyembunyikan SSID"], ak: 0 },
  { t: "Memperbarui firmware router penting untuk keamanan.", k: true,
    a: ["Agar lampu router lebih terang", "Karena pembaruan menambal celah keamanan yang ditemukan produsen", "Agar kuota lebih hemat"], ak: 1 },
  { t: "Memperpanjang kata sandi lebih berdampak daripada sekadar menambah satu simbol.", k: true,
    a: ["Setiap tambahan karakter melipatgandakan jumlah kemungkinan yang harus ditebak", "Kata sandi panjang lebih mudah diingat", "Simbol tidak diizinkan di Wi-Fi"], ak: 0 }
];

/* ---------- TANTANGAN SANDI GESER ---------- */
BJ_DATA.sandi = [
  { mode: "dekripsi", plain: "JAGA KATA SANDI", geser: 3, kunciDiketahui: true, petunjuk: "Kunci geser = 3. Geser setiap huruf mundur 3 langkah." },
  { mode: "dekripsi", plain: "PAKAI WPA TIGA", geser: 5, kunciDiketahui: true, petunjuk: "Kunci geser = 5." },
  { mode: "enkripsi", plain: "BENTENG", geser: 7, kunciDiketahui: true, petunjuk: "Enkripsi kata BENTENG dengan geser maju 7." },
  { mode: "dekripsi", plain: "FIREWALL MENJAGA GERBANG", geser: 11, kunciDiketahui: false, petunjuk: "Kunci tidak diketahui. Coba semua geseran sampai muncul kalimat bermakna (inilah brute force)." },
  { mode: "dekripsi", plain: "ENKRIPSI MELINDUNGI KERAHASIAAN", geser: 19, kunciDiketahui: false, petunjuk: "Kunci tidak diketahui. Berapa kali kamu harus mencoba paling banyak?" }
];

/* ---------- STUDI KASUS WI-FI WARUNG KOPI ---------- */
BJ_DATA.kasus = {
  judul: "Wi-Fi Warkop Daeng Ngopi",
  cerita: `Daeng Rudi membuka warung kopi di dekat kampus di Makassar. Agar ramai, ia memasang Wi-Fi gratis bernama <b>WarkopDaeng_Free</b> tanpa kata sandi. Router dipasang teknisi dua tahun lalu dan belum pernah diatur ulang: username dan kata sandi panelnya masih <code>admin/admin</code>, tombol WPS menyala, dan firmware belum pernah diperbarui. Komputer kasir (tempat rekap penjualan dan aplikasi dompet digital usaha) serta kamera CCTV tersambung ke Wi-Fi yang sama dengan pelanggan. Beberapa pelanggan rutin membuka m-banking dan menyelesaikan tugas kuliah di sana. Minggu lalu, seorang pelanggan melihat ada Wi-Fi lain bernama <b>WarkopDaeng-Free</b> yang sinyalnya lebih kuat.`,
  kondisi: [
    { t: "Wi-Fi pelanggan terbuka tanpa kata sandi dan tanpa enkripsi", risiko: true, aspek: "Kerahasiaan" },
    { t: "Panel router masih memakai admin/admin", risiko: true, aspek: "Kerahasiaan, Keutuhan" },
    { t: "Tombol/PIN WPS menyala", risiko: true, aspek: "Kerahasiaan" },
    { t: "Firmware router tidak pernah diperbarui", risiko: true, aspek: "Semua aspek" },
    { t: "Komputer kasir dan CCTV satu jaringan dengan pelanggan", risiko: true, aspek: "Kerahasiaan, Keutuhan" },
    { t: "Muncul Wi-Fi bernama mirip (WarkopDaeng-Free)", risiko: true, aspek: "Kerahasiaan, Keutuhan" },
    { t: "Warung menyediakan colokan listrik untuk pelanggan", risiko: false, aspek: "-" },
    { t: "Warung buka sampai pukul 23.00", risiko: false, aspek: "-" }
  ],
  pemicuRekomendasi: [
    "Pisahkan jaringan tamu untuk pelanggan dari jaringan kasir & CCTV",
    "Aktifkan WPA3/WPA2-AES dengan kata sandi yang dipasang di meja kasir",
    "Ganti username & kata sandi admin router",
    "Matikan WPS",
    "Perbarui firmware router",
    "Pasang pengumuman nama Wi-Fi resmi agar pelanggan waspada evil twin",
    "Imbau pelanggan memakai HTTPS dan menunda transaksi bank"
  ],
  rubrik: [
    ["Identifikasi risiko", "Menyebut 1–2 risiko", "Menyebut 3–4 risiko", "Menyebut 5 risiko dengan benar", "Menyebut semua risiko dan aspek C-I-A-nya"],
    ["Penilaian risiko", "Tidak memakai kemungkinan × dampak", "Penilaian ada tapi kurang tepat", "Penilaian tepat untuk sebagian besar risiko", "Penilaian tepat dan beralasan"],
    ["Rekomendasi", "Umum, tidak spesifik", "Spesifik untuk sebagian risiko", "Spesifik dan menjawab tiap risiko", "Spesifik, berurutan sesuai prioritas, dan realistis"],
    ["Komunikasi", "Sulit dipahami", "Cukup jelas", "Jelas dan runtut", "Jelas, runtut, dan meyakinkan pemilik warung"]
  ]
};

/* ---------- AUDIT WI-FI RUMAH ---------- */
BJ_DATA.audit = [
  { t: "Mode keamanan Wi-Fi memakai WPA2-AES atau WPA3", cara: "Di HP: Setelan → Wi-Fi → ketuk nama Wi-Fi → lihat 'Keamanan'. Atau tanyakan ke orang tua/penyedia internet.", saran: "Minta orang tua/teknisi mengganti mode keamanan ke WPA3 atau WPA2-AES." },
  { t: "Kata sandi Wi-Fi minimal 12 karakter dan bukan kata umum", cara: "Ingat-ingat kata sandi Wi-Fi rumah (jangan ditulis di laporan!).", saran: "Usulkan frasa sandi panjang, misalnya gabungan 3–4 kata dengan simbol." },
  { t: "Kata sandi Wi-Fi tidak ditempel di tempat yang terlihat tamu", cara: "Periksa apakah kata sandi ditulis di dinding atau di bawah router.", saran: "Simpan kata sandi di tempat pribadi; buat jaringan tamu untuk tamu." },
  { t: "Kredensial admin router sudah bukan bawaan pabrik", cara: "Lihat stiker di bawah router. Bila tertulis admin/admin dan masih dipakai, berarti belum diganti.", saran: "Ganti username dan kata sandi admin router (dengan izin orang tua)." },
  { t: "WPS dimatikan", cara: "Tanyakan ke pemilik/teknisi atau lihat menu WPS di panel router.", saran: "Matikan WPS di panel router." },
  { t: "Firmware router diperbarui dalam 1 tahun terakhir", cara: "Lihat menu 'System/Firmware' di panel router atau tanyakan ke penyedia internet.", saran: "Periksa pembaruan firmware atau minta penyedia internet memperbaruinya." },
  { t: "Manajemen jarak jauh (remote management) dimatikan", cara: "Lihat menu 'Remote Management' di panel router.", saran: "Matikan remote management bila tidak benar-benar dibutuhkan." },
  { t: "Semua perangkat yang tersambung dikenali", cara: "Lihat daftar perangkat di aplikasi/panel router dan cocokkan dengan perangkat di rumah.", saran: "Blokir perangkat tak dikenal lalu ganti kata sandi Wi-Fi." },
  { t: "Ada jaringan tamu terpisah untuk tamu atau perangkat pintar", cara: "Periksa apakah router punya SSID 'Guest' yang aktif.", saran: "Aktifkan jaringan tamu agar tamu tidak satu jaringan dengan perangkat keluarga." },
  { t: "HP dan laptop keluarga mendapat pembaruan sistem terbaru", cara: "Setelan → Sistem → Pembaruan sistem.", saran: "Pasang pembaruan sistem dan aplikasi secara rutin." },
  { t: "Perangkat keluarga memakai kunci layar", cara: "Periksa apakah HP/laptop bisa dibuka tanpa PIN atau sidik jari.", saran: "Aktifkan PIN, pola, atau sidik jari." },
  { t: "Akun penting keluarga memakai autentikasi dua langkah", cara: "Tanyakan apakah akun Google/WhatsApp/bank memakai OTP atau verifikasi dua langkah.", saran: "Aktifkan verifikasi dua langkah di akun penting." }
];

/* ---------- ANGKET KEBERMANFAATAN ---------- */
BJ_DATA.angket = [
  "Benteng Jaringan membantu saya memahami cara kerja keamanan jaringan, bukan sekadar menghafal istilah.",
  "Lab Simulasi Router membuat saya lebih percaya diri mengatur keamanan Wi-Fi.",
  "Kuis Luruskan Pemahaman membantu saya menyadari pemahaman yang keliru.",
  "Materi mudah diakses dan diulang dari HP.",
  "Saya akan menerapkan kebiasaan aman di rumah dan saat memakai Wi-Fi publik."
];
