/* =========================================================
   LAB SIMULASI ROUTER "BentengLink AX1500" (fiktif)
   Murid mengamankan router tiruan tanpa perangkat fisik.
   ========================================================= */
(function () {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const PABRIK = () => ({
    ssid: "BentengLink_5A2F", broadcast: true,
    mode: "WEP", enc: "TKIP", pass: "12345678",
    wps: true, adminUser: "admin", adminPass: "admin",
    fw: "1.0.2", remote: true,
    guest: false, guestSsid: "BentengLink_Tamu", guestPass: ""
  });
  const FW_BARU = "1.2.0";
  const UMUM = ["12345678", "123456789", "1234567890", "password", "password123", "admin", "admin123", "qwerty", "qwertyuiop", "11111111", "00000000", "87654321", "iloveyou", "sayang", "bismillah", "indonesia", "makassar", "wifirumah", "rahasia", "katasandi"];

  function kekuatan(p) {
    p = p || "";
    const kelas = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(p)).length;
    const len = p.length;
    if (!len) return { n: 0, t: "Kosong", w: "#c2c8d3" };
    if (UMUM.includes(p.toLowerCase()) || len < 8 || /^(.)\1+$/.test(p)) return { n: 0, t: "Sangat lemah", w: "#d64545" };
    if (len < 10) return { n: 1, t: "Lemah", w: "#e36c3a" };
    if ((len >= 12 && kelas >= 3) || len >= 16) return { n: 4, t: "Kuat", w: "#0f9d8a" };
    if (kelas >= 3 || len >= 12) return { n: 3, t: "Cukup", w: "#7bb33a" };
    return { n: 2, t: "Sedang", w: "#e0a030" };
  }
  const MODE = [
    ["OPEN", "Tanpa keamanan (Open)"], ["WEP", "WEP"], ["WPA", "WPA-PSK"], ["WPA2", "WPA2-PSK"],
    ["WPA2/3", "WPA2/WPA3-Personal (campuran)"], ["WPA3", "WPA3-Personal (SAE)"]
  ];
  const labelMode = (m) => (MODE.find((x) => x[0] === m) || [m, m])[1];

  /* ---------- misi ---------- */
  const MISI = [
    { id: "mode", t: "Pakai WPA3 (atau WPA2-AES)", poin: 15, cek: (c) => c.mode === "WPA3" || c.mode === "WPA2/3" || (c.mode === "WPA2" && c.enc === "AES") },
    { id: "pass", t: "Kata sandi Wi-Fi kuat (≥ 12 karakter, campuran)", poin: 15, cek: (c) => c.mode !== "OPEN" && kekuatan(c.pass).n === 4 },
    { id: "admin", t: "Ganti kredensial admin bawaan", poin: 15, cek: (c) => c.adminPass !== "admin" && kekuatan(c.adminPass).n >= 3 && c.adminPass !== c.pass },
    { id: "wps", t: "Nonaktifkan WPS", poin: 15, cek: (c) => !c.wps },
    { id: "fw", t: "Perbarui firmware ke versi terbaru", poin: 15, cek: (c) => c.fw === FW_BARU },
    { id: "remote", t: "Matikan manajemen jarak jauh", poin: 15, cek: (c) => !c.remote },
    { id: "guest", t: "Bonus: aktifkan jaringan tamu bersandi", poin: 5, bonus: true, cek: (c) => c.guest && kekuatan(c.guestPass).n >= 3 && c.guestPass !== c.pass },
    { id: "ssid", t: "Bonus: ganti nama Wi-Fi bawaan (tanpa data pribadi)", poin: 5, bonus: true, cek: (c) => c.ssid !== PABRIK().ssid && c.ssid.trim().length >= 3 }
  ];
  const skorLab = (c) => MISI.reduce((a, m) => a + (m.cek(c) ? m.poin : 0), 0);

  const MENU = [
    ["status", "Status"], ["nirkabel", "Nirkabel"], ["keamanan", "Keamanan Nirkabel", ["mode", "pass"]],
    ["wps", "WPS", ["wps"]], ["tamu", "Jaringan Tamu", ["guest"]], ["admin", "Administrasi", ["admin"]],
    ["remote", "Manajemen Jarak Jauh", ["remote"]], ["firmware", "Pembaruan Firmware", ["fw"]]
  ];

  const Lab = {
    render(root, ctx) {
      const st = ctx.store.s.lab || (ctx.store.s.lab = { cfg: PABRIK(), login: false, hal: "status", catatan: { sembunyiSSID: false, salahLogin: 0, reset: 0 } });
      const simpan = () => ctx.store.simpan();
      const C = st.cfg;

      root.innerHTML = `
        <div class="card"><div class="eyebrow">Langkah 4 · TP 3</div><h1>🛜 Lab Simulasi Router</h1>
          <p>Kamu baru dipanggil untuk mengamankan router <b>BentengLink AX1500</b> milik keluarga Pak Rahman. Router ini masih memakai pengaturan pabrik. Selesaikan semua misi pada panel <b>Misi</b>. Tenang, ini simulasi: salah atur tidak merusak apa pun.</p>
          <p class="small muted">Petunjuk: kredensial bawaan biasanya tertera di stiker bawah router. Pada router ini: <code>admin</code> / <code>admin</code>. Ingat kredensial baru yang kamu buat!${ctx && window.BJ_CONFIG.tautan.emulatorRouter ? ` Setelah selesai, coba juga <a target="_blank" rel="noopener" href="${esc(window.BJ_CONFIG.tautan.emulatorRouter)}">emulator panel router resmi TP-Link</a>.` : ""}</p>
        </div>
        <div class="lab-layout">
          <div class="browser">
            <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url"><span class="warn">⚠ Tidak aman</span> &nbsp;http://192.168.0.1/</span></div>
            <div class="rt" id="rt"></div>
          </div>
          <div class="lab-side">
            <div class="card skor-lab"><div class="small muted">Skor keamanan router</div><div class="angka" id="skorL">0</div><div class="meter"><i id="jarumL"></i></div></div>
            <div class="card"><h3 style="margin-top:0">Misi</h3><ul class="misi" id="misi"></ul>
              <div class="btn-row"><button class="btn amber" id="kumpulLab">Kumpulkan hasil</button><button class="btn ghost kecil" id="resetLab">Reset pabrik</button></div></div>
          </div>
        </div>`;

      const rt = root.querySelector("#rt");
      const gambarMisi = () => {
        const s = skorLab(C);
        root.querySelector("#skorL").textContent = s;
        root.querySelector("#skorL").style.color = s >= 90 ? "var(--teal)" : s >= 50 ? "#c7792b" : "var(--red)";
        root.querySelector("#jarumL").style.left = s + "%";
        root.querySelector("#misi").innerHTML = MISI.map((m) => `<li class="${m.cek(C) ? "ok" : ""}"><span class="cek">${m.cek(C) ? "✓" : ""}</span><span>${esc(m.t)} <small class="muted">(${m.poin})</small></span></li>`).join("");
      };

      const note = (jenis, html) => `<div class="rt-note ${jenis}">${html}</div>`;
      const row = (lbl, ctrl) => `<div class="rt-row"><span>${lbl}</span><div>${ctrl}</div></div>`;
      const sw = (id, on) => `<label class="switch"><input type="checkbox" id="${id}" ${on ? "checked" : ""}><span></span></label>`;
      const pwInput = (id, val) => `<input type="password" id="${id}" value="${esc(val)}" autocomplete="off"><label style="font-weight:400;font-size:.8rem;margin-top:4px"><input type="checkbox" data-show="${id}"> tampilkan</label><div class="kekuatan"><i id="${id}-k"></i></div><small id="${id}-t" class="muted"></small>`;
      const pasangMeter = (id) => {
        const el = rt.querySelector("#" + id); if (!el) return;
        const up = () => { const k = kekuatan(el.value); const b = rt.querySelector("#" + id + "-k"); b.style.width = (k.n + 1) * 20 + "%"; b.style.background = k.w; rt.querySelector("#" + id + "-t").textContent = k.t + " · " + el.value.length + " karakter"; };
        el.addEventListener("input", up); up();
        const sh = rt.querySelector(`[data-show="${id}"]`); if (sh) sh.addEventListener("change", () => { el.type = sh.checked ? "text" : "password"; });
      };
      let pesan = "";
      const setelah = (html) => { pesan = html; gambarMisi(); simpan(); halaman(); };

      function login() {
        rt.innerHTML = `<div class="rt-head"><b>BentengLink</b><small>AX1500 Wi-Fi Router</small></div>
          <div class="rt-login"><h3 style="margin-top:0">Masuk ke panel router</h3>
            ${pesan}
            <input type="text" id="lu" placeholder="Nama pengguna" autocomplete="off">
            <input type="password" id="lp" placeholder="Kata sandi" autocomplete="off">
            <button class="rt-btn" id="lb" style="width:100%">Masuk</button>
            <p class="small muted" style="margin-top:12px">Lupa kredensial? Gunakan tombol <b>Reset pabrik</b> (semua pengaturan kembali seperti semula).</p></div>`;
        pesan = "";
        const go = () => {
          if (rt.querySelector("#lu").value === C.adminUser && rt.querySelector("#lp").value === C.adminPass) {
            st.login = true; simpan();
            pesan = C.adminPass === "admin" ? note("bad", "⚠ Kamu baru saja masuk memakai kredensial bawaan <b>admin/admin</b>. Siapa pun yang tersambung ke Wi-Fi ini bisa melakukan hal yang sama! Segera ganti di menu <b>Administrasi</b>.") : "";
            halaman();
          } else { st.catatan.salahLogin++; simpan(); pesan = note("bad", "Nama pengguna atau kata sandi salah."); login(); }
        };
        rt.querySelector("#lb").addEventListener("click", go);
        rt.querySelector("#lp").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
      }

      function halaman() {
        if (!st.login) return login();
        const h = st.hal;
        let isi = "";
        if (h === "status") {
          const asing = C.mode === "OPEN" || C.mode === "WEP" || kekuatan(C.pass).n < 2;
          isi = `<h4>Status</h4>
            <div class="status-grid">
              <div>Model<b>BentengLink AX1500</b></div><div>Firmware<b>${C.fw}${C.fw !== FW_BARU ? ' <span style="color:var(--red)">●</span>' : ""}</b></div>
              <div>Nama Wi-Fi (SSID)<b>${esc(C.ssid)}</b></div><div>Keamanan<b>${labelMode(C.mode)}${["WPA", "WPA2"].includes(C.mode) ? " · " + C.enc : ""}</b></div>
              <div>WPS<b>${C.wps ? "Aktif" : "Nonaktif"}</b></div><div>Manajemen jarak jauh<b>${C.remote ? "Aktif" : "Nonaktif"}</b></div>
            </div>
            <h4 style="margin-top:18px">Perangkat tersambung</h4>
            <table class="tabel"><thead><tr><th>Nama perangkat</th><th>Alamat IP</th><th>Jaringan</th></tr></thead><tbody>
              <tr><td>HP-Pak-Rahman</td><td>192.168.0.101</td><td>Utama</td></tr>
              <tr><td>Laptop-Sekolah-Nisa</td><td>192.168.0.102</td><td>Utama</td></tr>
              <tr><td>Smart-TV-Ruang-Tamu</td><td>192.168.0.103</td><td>Utama</td></tr>
              ${asing ? `<tr style="background:#fde6e6"><td>❓ android-7f3a2c</td><td>192.168.0.117</td><td>Utama</td></tr>` : ""}
              ${C.guest ? `<tr><td>HP-Tamu</td><td>192.168.1.20</td><td>Tamu</td></tr>` : ""}
            </tbody></table>
            ${asing ? note("bad", "Ada perangkat <b>tak dikenal</b> yang ikut memakai Wi-Fi ini. Penyebabnya: keamanan nirkabel lemah. Perbaiki di menu <b>Keamanan Nirkabel</b>.") : note("good", "Tidak ada perangkat tak dikenal. Kerja bagus!")}`;
        } else if (h === "nirkabel") {
          isi = `<h4>Pengaturan Nirkabel</h4>
            ${row("Nama jaringan (SSID)", `<input type="text" id="ssid" maxlength="32" value="${esc(C.ssid)}">`)}
            ${row("Siarkan SSID", sw("bc", C.broadcast) + ' <small class="muted">Matikan untuk menyembunyikan nama Wi-Fi</small>')}
            ${note("warn", "Tip: nama Wi-Fi bawaan memberi tahu merek dan model router. Ganti dengan nama netral, jangan memakai nama lengkap, alamat rumah, atau nomor HP.")}
            <button class="rt-btn" id="sv">Simpan</button>`;
        } else if (h === "keamanan") {
          const pakaiEnc = ["WPA", "WPA2"].includes(C.mode);
          isi = `<h4>Keamanan Nirkabel</h4>
            ${row("Mode keamanan", `<select id="mode">${MODE.map(([v, t]) => `<option value="${v}" ${v === C.mode ? "selected" : ""}>${t}</option>`).join("")}</select>`)}
            <div id="encRow" style="${pakaiEnc ? "" : "display:none"}">${row("Enkripsi", `<select id="enc">${["TKIP", "AES", "TKIP+AES"].map((v) => `<option ${v === C.enc ? "selected" : ""}>${v}</option>`).join("")}</select>`)}</div>
            <div id="passRow" style="${C.mode === "OPEN" ? "display:none" : ""}">${row("Kata sandi Wi-Fi", pwInput("pw", C.pass))}</div>
            <button class="rt-btn" id="sv">Simpan</button>`;
        } else if (h === "wps") {
          isi = `<h4>WPS (Wi-Fi Protected Setup)</h4>
            ${row("Status WPS", sw("wpsOn", C.wps))}
            ${row("PIN router", "<code>12345670</code>")}
            ${note("warn", "WPS memudahkan perangkat tersambung dengan tombol atau PIN 8 digit. PIN ini dapat ditebak dengan <i>brute force</i> dalam hitungan jam.")}
            <button class="rt-btn" id="sv">Simpan</button>`;
        } else if (h === "tamu") {
          isi = `<h4>Jaringan Tamu</h4>
            ${row("Aktifkan jaringan tamu", sw("gOn", C.guest))}
            ${row("Nama jaringan tamu", `<input type="text" id="gSsid" maxlength="32" value="${esc(C.guestSsid)}">`)}
            ${row("Kata sandi tamu", pwInput("gpw", C.guestPass))}
            ${note("warn", "Jaringan tamu memisahkan perangkat tamu dari perangkat keluarga (segmentasi). Gunakan kata sandi yang <b>berbeda</b> dari Wi-Fi utama.")}
            <button class="rt-btn" id="sv">Simpan</button>`;
        } else if (h === "admin") {
          isi = `<h4>Administrasi · Akun Pengelola</h4>
            ${row("Nama pengguna baru", `<input type="text" id="au" maxlength="24" value="${esc(C.adminUser)}">`)}
            ${row("Kata sandi lama", `<input type="password" id="aold" autocomplete="off">`)}
            ${row("Kata sandi baru", pwInput("anew", ""))}
            ${row("Ulangi kata sandi baru", `<input type="password" id="anew2" autocomplete="off">`)}
            ${note("warn", "Kata sandi admin harus berbeda dari kata sandi Wi-Fi: orang yang tahu sandi Wi-Fi (tamu, tetangga) tidak boleh bisa mengubah pengaturan router. Setelah disimpan, kamu harus masuk ulang.")}
            <button class="rt-btn" id="sv">Simpan</button>`;
        } else if (h === "remote") {
          isi = `<h4>Manajemen Jarak Jauh</h4>
            ${row("Izinkan akses panel dari internet", sw("rmOn", C.remote))}
            ${row("Port", "<code>8080</code>")}
            ${note("warn", "Bila aktif, panel router bisa dibuka dari mana saja lewat internet. Matikan bila tidak benar-benar dibutuhkan.")}
            <button class="rt-btn" id="sv">Simpan</button>`;
        } else if (h === "firmware") {
          isi = `<h4>Pembaruan Firmware</h4>
            ${row("Versi terpasang", `<b>${C.fw}</b>`)}
            ${C.fw === FW_BARU ? note("good", "Firmware sudah versi terbaru.") : `<div id="fwArea"><button class="rt-btn sek" id="cekFw">Periksa pembaruan</button></div>`}`;
        }
        rt.innerHTML = `<div class="rt-head"><b>BentengLink</b><small>Masuk sebagai ${esc(C.adminUser)} · <a href="#" id="logout" style="color:#fff">Keluar</a></small></div>
          <div class="rt-body"><div class="rt-menu">${MENU.map(([k, t, ms]) => {
            const dot = ms ? (ms.every((id) => MISI.find((m) => m.id === id).cek(C)) ? "ok" : "no") : "";
            return `<button data-h="${k}" class="${k === h ? "aktif" : ""}">${t}${dot ? `<span class="dot ${dot}"></span>` : ""}</button>`;
          }).join("")}</div>
          <div class="rt-page">${pesan}${isi}</div></div>`;
        pesan = "";
        rt.querySelectorAll(".rt-menu button").forEach((b) => b.addEventListener("click", () => { st.hal = b.dataset.h; simpan(); halaman(); }));
        rt.querySelector("#logout").addEventListener("click", (e) => { e.preventDefault(); st.login = false; simpan(); login(); });
        pasangMeter("pw"); pasangMeter("gpw"); pasangMeter("anew");
        const q = (s) => rt.querySelector(s);
        const sv = q("#sv");

        if (h === "keamanan") {
          q("#mode").addEventListener("change", (e) => { const v = e.target.value; q("#encRow").style.display = ["WPA", "WPA2"].includes(v) ? "" : "none"; q("#passRow").style.display = v === "OPEN" ? "none" : ""; });
        }
        if (h === "firmware" && q("#cekFw")) {
          q("#cekFw").addEventListener("click", () => {
            q("#fwArea").innerHTML = `${note("warn", `Versi baru tersedia: <b>${FW_BARU}</b>. Catatan rilis: menambal celah keamanan pada fitur WPS dan halaman login admin, memperbaiki kestabilan.`)}
              <button class="rt-btn" id="upFw">Perbarui sekarang</button>`;
            q("#upFw").addEventListener("click", () => {
              q("#fwArea").innerHTML = `<p class="small">Memperbarui… <b>jangan matikan router</b>.</p><div class="fw-bar"><i id="fwI"></i></div>`;
              let p = 0; const t = setInterval(() => {
                p += 5; const i = rt.querySelector("#fwI"); if (i) i.style.width = p + "%";
                if (p >= 100) { clearInterval(t); C.fw = FW_BARU; setelah(note("good", `Firmware berhasil diperbarui ke versi ${FW_BARU}. Celah keamanan lama sudah ditambal.`)); }
              }, 150);
            });
          });
        }
        if (!sv) return;
        sv.addEventListener("click", () => {
          if (h === "nirkabel") {
            const ssid = q("#ssid").value.trim();
            if (ssid.length < 1) return setelah(note("bad", "SSID tidak boleh kosong."));
            C.ssid = ssid; const sembunyi = !q("#bc").checked; C.broadcast = !sembunyi;
            if (sembunyi) st.catatan.sembunyiSSID = true;
            setelah(sembunyi
              ? note("warn", "Tersimpan. <b>Perhatikan:</b> menyembunyikan SSID <b>tidak</b> membuat Wi-Fi aman. Nama jaringan tetap ikut terkirim saat perangkat tersambung dan mudah ditemukan aplikasi pemindai, bahkan perangkatmu jadi terus 'memanggil' nama itu di mana pun. Andalkan enkripsi WPA3 dan kata sandi kuat. (Skor tidak bertambah.)")
              : note("good", "Pengaturan nirkabel tersimpan." + (/\d{3,}|jl\.?|jalan|rumah|no\.?\s?\d/i.test(ssid) ? " Tapi hati-hati, nama ini tampaknya memuat alamat atau angka pribadi." : "")));
          } else if (h === "keamanan") {
            const mode = q("#mode").value, enc = q("#enc").value, pass = q("#pw") ? q("#pw").value : "";
            if (mode !== "OPEN" && pass.length < 8) return setelah(note("bad", "Kata sandi WPA minimal 8 karakter."));
            C.mode = mode; C.enc = mode === "WPA3" || mode === "WPA2/3" ? "AES" : enc; if (mode !== "OPEN") C.pass = pass;
            const k = kekuatan(C.pass);
            let n;
            if (mode === "OPEN") n = note("bad", "Tersimpan, tetapi Wi-Fi kini <b>terbuka tanpa enkripsi</b>. Semua data bisa disadap dan siapa pun bisa tersambung.");
            else if (mode === "WEP") n = note("bad", "WEP sudah rusak dan bisa dibobol dalam hitungan menit. Pilih WPA3 atau WPA2.");
            else if (mode === "WPA") n = note("bad", "WPA (TKIP) sudah usang. Pilih WPA3 atau minimal WPA2 dengan AES.");
            else if (mode === "WPA2" && enc !== "AES") n = note("warn", "WPA2 tersimpan, tetapi enkripsi " + enc + " melemahkan keamanan. Pilih <b>AES</b>.");
            else if (k.n < 4) n = note("warn", `Mode keamanan sudah baik, tetapi kata sandi masih <b>${k.t.toLowerCase()}</b>. Buat minimal 12 karakter dengan huruf besar, kecil, angka, dan simbol.`);
            else n = note("good", `Mantap! ${labelMode(mode)} dengan kata sandi kuat. ${mode === "WPA2/3" ? "Mode campuran dipakai agar perangkat lama tetap bisa tersambung." : ""}`);
            setelah(n);
          } else if (h === "wps") {
            C.wps = q("#wpsOn").checked;
            setelah(C.wps ? note("warn", "WPS masih aktif.") : note("good", "WPS dinonaktifkan. Pintu belakang ini sudah tertutup."));
          } else if (h === "tamu") {
            const on = q("#gOn").checked, gp = q("#gpw").value;
            if (on && gp.length < 8) return setelah(note("bad", "Kata sandi jaringan tamu minimal 8 karakter."));
            if (on && gp === C.pass) return setelah(note("bad", "Kata sandi tamu tidak boleh sama dengan Wi-Fi utama."));
            C.guest = on; C.guestSsid = q("#gSsid").value.trim() || "Tamu"; C.guestPass = gp;
            setelah(on ? note("good", "Jaringan tamu aktif. Tamu tidak bisa melihat perangkat keluarga.") : note("warn", "Jaringan tamu dimatikan."));
          } else if (h === "admin") {
            const au = q("#au").value.trim(), old = q("#aold").value, n1 = q("#anew").value, n2 = q("#anew2").value;
            if (old !== C.adminPass) return setelah(note("bad", "Kata sandi lama salah."));
            if (!au) return setelah(note("bad", "Nama pengguna tidak boleh kosong."));
            if (n1 !== n2) return setelah(note("bad", "Ulangan kata sandi baru tidak sama."));
            if (n1 === C.pass) return setelah(note("bad", "Kata sandi admin tidak boleh sama dengan kata sandi Wi-Fi."));
            if (kekuatan(n1).n < 3) return setelah(note("bad", "Kata sandi admin terlalu lemah. Gunakan minimal 10–12 karakter campuran."));
            C.adminUser = au; C.adminPass = n1; st.login = false;
            pesan = note("good", "Kredensial admin berhasil diganti. Silakan masuk kembali dengan nama pengguna dan kata sandi baru.");
            gambarMisi(); simpan(); login();
          } else if (h === "remote") {
            C.remote = q("#rmOn").checked;
            setelah(C.remote ? note("warn", "Manajemen jarak jauh masih aktif.") : note("good", "Panel router kini hanya bisa dibuka dari dalam jaringan rumah."));
          }
        });
      }

      root.querySelector("#resetLab").addEventListener("click", () => {
        if (!confirm("Kembalikan router ke pengaturan pabrik? Semua misi akan diulang.")) return;
        st.cfg = PABRIK(); st.login = false; st.hal = "status"; st.catatan.reset++; simpan();
        Lab.render(root, ctx);
      });
      root.querySelector("#kumpulLab").addEventListener("click", () => {
        const s = skorLab(C);
        if (!st.login && C.adminPass === "admin") return ctx.toast("Masuk ke panel router dan selesaikan misi terlebih dahulu.");
        const detail = { mode: C.mode, enc: C.enc, kekuatanSandi: kekuatan(C.pass).t, wps: C.wps, firmware: C.fw, remote: C.remote, adminDiganti: C.adminPass !== "admin", tamu: C.guest, sembunyiSSID: st.catatan.sembunyiSSID, misi: MISI.filter((m) => m.cek(C)).map((m) => m.id).join(",") };
        const r = ctx.simpanSkor(s, detail);
        const u = ctx.user;
        const bg = document.createElement("div"); bg.className = "modal-bg";
        bg.innerHTML = `<div class="modal"><div class="eyebrow">Laporan konfigurasi</div><h2>Router BentengLink · ${s}/100</h2>
          <p class="small">${esc(u.nama)} · ${esc(u.kelas)}/${esc(u.absen)} · ${new Date().toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" })}</p>
          <table class="tabel"><tbody>
            <tr><td>Nama Wi-Fi</td><td>${esc(C.ssid)}${C.broadcast ? "" : " (disembunyikan)"}</td></tr>
            <tr><td>Mode keamanan</td><td>${labelMode(C.mode)}${["WPA", "WPA2"].includes(C.mode) ? " · " + C.enc : ""}</td></tr>
            <tr><td>Kekuatan kata sandi Wi-Fi</td><td>${kekuatan(C.pass).t}</td></tr>
            <tr><td>Kredensial admin</td><td>${C.adminPass !== "admin" ? "Sudah diganti" : "Masih bawaan"}</td></tr>
            <tr><td>WPS</td><td>${C.wps ? "Aktif" : "Nonaktif"}</td></tr>
            <tr><td>Firmware</td><td>${C.fw}</td></tr>
            <tr><td>Manajemen jarak jauh</td><td>${C.remote ? "Aktif" : "Nonaktif"}</td></tr>
            <tr><td>Jaringan tamu</td><td>${C.guest ? "Aktif" : "Nonaktif"}</td></tr>
          </tbody></table>
          ${s < 90 ? `<div class="kotak ingat small">Masih ada misi yang belum selesai. Kamu boleh melanjutkan dan mengumpulkan lagi; nilai terbaik yang dicatat.</div>` : `<div class="kotak sukses small"><b>Router aman!</b> ${r.baru ? "Nilai tercatat." : "Nilai terbaikmu: " + r.skor + "."}</div>`}
          <p class="small muted">📸 Ambil tangkapan layar laporan ini lalu unggah ke tugas Lab Simulasi di Google Classroom.</p>
          <div class="btn-row"><button class="btn" data-tutup>Tutup</button><a class="btn amber" href="#/kuis" data-tutup>Lanjut ke Kuis →</a></div></div>`;
        bg.addEventListener("click", (e) => { if (e.target === bg || e.target.closest("[data-tutup]")) bg.remove(); });
        document.body.appendChild(bg);
      });

      gambarMisi();
      halaman();
    }
  };
  window.Lab = Lab;
})();
