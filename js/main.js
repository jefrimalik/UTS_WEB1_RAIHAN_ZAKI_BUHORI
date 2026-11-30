const rupiah = n => 'Rp' + Number(n).toLocaleString('id-ID');
const ambil = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const simpan = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const $ = id => document.getElementById(id);

function tampilPesan(teks, tipe) {
  const el = $('pesan');
  el.className = 'alert alert-' + tipe;
  el.textContent = teks;
}

/* ===== HALAMAN UTAMA ===== */
function renderInfo() {
  const wadah = $('daftarInfo');
  INFO.forEach(i => {
    wadah.insertAdjacentHTML('beforeend',
      `<div class="col-md-6 col-lg-4"><a class="info-card" style="--c:${i.warna}" href="detail.html?id=${i.id}">
        <h3>${i.judul}</h3><p>${i.ringkas}</p><span class="more">Lihat detail</span></a></div>`);
  });
}

/* ===== HALAMAN DETAIL ===== */
function renderDetail() {
  const id = new URLSearchParams(location.search).get('id');
  const i = INFO.find(x => x.id === id);
  if (!i) { $('detail').innerHTML = '<div class="container py-5"><div class="alert alert-warning">Informasi tidak ditemukan. <a href="index.html">Kembali ke beranda</a></div></div>'; return; }
  document.title = i.judul + ' | ArenaBook';
  const fakta = i.fakta.map(f => `<div class="col-md-4"><div class="fact"><small class="text-secondary">${f[0]}</small><b>${f[1]}</b></div></div>`).join('');
  const poin = i.poin.map(p => `<li class="mb-2">${p}</li>`).join('');
  $('detail').innerHTML = `
    <div class="detail-head" style="--c:${i.warna}"><div class="container">
      <a class="btn btn-sm btn-line mb-3" href="index.html">&larr; Kembali</a>
      <h1>${i.judul}</h1><p class="mb-0 fs-5">${i.ringkas}</p></div></div>
    <div class="container py-5">
      <div class="row g-3 mb-4">${fakta}</div>
      <p class="fs-5" style="max-width:70ch">${i.isi}</p>
      <ul class="mt-4" style="max-width:70ch">${poin}</ul>
      <a class="btn btn-court mt-3" href="login.html">Login untuk memesan</a>
    </div>`;
}

/* ===== REGISTRASI ===== */
function prosesRegistrasi(e) {
  e.preventDefault();
  const nama = $('nama').value.trim(), email = $('email').value.trim().toLowerCase();
  const pass = $('password').value, ulang = $('ulang').value;
  if (nama === '' || email === '' || pass === '') { tampilPesan('Semua kolom wajib diisi.', 'danger'); return; }
  if (!email.includes('@') || !email.includes('.')) { tampilPesan('Format email tidak valid.', 'danger'); return; }
  if (pass.length < 6) { tampilPesan('Password minimal 6 karakter.', 'danger'); return; }
  if (pass !== ulang) { tampilPesan('Konfirmasi password tidak sama.', 'danger'); return; }
  const users = ambil('users', []);
  if (users.some(u => u.email === email)) { tampilPesan('Email sudah terdaftar. Silakan login.', 'danger'); return; }
  users.push({ nama, email, password: pass });
  simpan('users', users);
  tampilPesan('Registrasi berhasil! Mengalihkan ke halaman login...', 'success');
  setTimeout(() => { window.location.href = 'login.html'; }, 1200);
}

/* ===== LOGIN (validasi dengan struktur percabangan if) ===== */
function prosesLogin(e) {
  e.preventDefault();
  const email = $('email').value.trim().toLowerCase();
  const pass = $('password').value;
  const users = [{ nama: 'Admin ArenaBook', email: 'admin@arenabook.id', password: 'admin123' }].concat(ambil('users', []));
  let cocok = null;
  for (let k = 0; k < users.length; k++) {
    if (users[k].email === email && users[k].password === pass) { cocok = users[k]; }
  }
  if (email === '' || pass === '') {
    tampilPesan('Email dan password wajib diisi.', 'danger');
  } else if (pass.length < 6) {
    tampilPesan('Password minimal 6 karakter.', 'danger');
  } else if (cocok) {
    simpan('sesi', { nama: cocok.nama, email: cocok.email });
    window.location.href = 'menu.html';   // login sesuai -> Menu Utama
  } else {
    tampilPesan('Email atau password salah.', 'danger');
  }
}

/* ===== MENU UTAMA ===== */
function keluar() { localStorage.removeItem('sesi'); window.location.href = 'login.html'; }

function initMenu() {
  const sesi = ambil('sesi', null);
  if (!sesi) { window.location.href = 'login.html'; return; }
  $('sapa').textContent = 'Halo, ' + sesi.nama;
  $('pilihLap').innerHTML = LAPANGAN.map(l => `<option value="${l.id}">${l.nama} – ${rupiah(l.harga)}/jam</option>`).join('');
  $('tanggal').min = new Date().toISOString().slice(0, 10);
  renderLapangan('semua');
  renderBooking();
}

function renderLapangan(filter) {
  const data = filter === 'semua' ? LAPANGAN : LAPANGAN.filter(l => l.jenis === filter);
  $('daftarLap').innerHTML = data.map(l => `
    <div class="col-sm-6 col-lg-4"><div class="court-card" style="--c:${WARNA[l.jenis]}"><div class="band"></div>
      <div class="body"><h3 class="h5 fw-bold">${l.nama}</h3><p class="text-secondary mb-1">${l.jenis[0].toUpperCase() + l.jenis.slice(1)}</p>
      <b>${rupiah(l.harga)}</b> / jam</div></div></div>`).join('');
  document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
}

function simpanBooking(e) {
  e.preventDefault();
  const idLap = Number($('pilihLap').value), tanggal = $('tanggal').value;
  const jam = $('jam').value, durasi = Number($('durasi').value);
  if (tanggal === '' || jam === '') { tampilPesan('Tanggal dan jam wajib diisi.', 'danger'); return; }
  const lap = LAPANGAN.find(l => l.id === idLap);
  const daftar = ambil('booking', []);
  const bentrok = daftar.some(b => b.idLap === idLap && b.tanggal === tanggal && b.jam === jam);
  if (bentrok) { tampilPesan('Lapangan sudah dipesan pada jam tersebut.', 'danger'); return; }
  daftar.push({ id: Date.now(), idLap, nama: lap.nama, tanggal, jam, durasi, total: lap.harga * durasi });
  simpan('booking', daftar);
  tampilPesan('Pemesanan disimpan.', 'success');
  renderBooking();
}

function hapusBooking(id) {
  simpan('booking', ambil('booking', []).filter(b => b.id !== id));
  renderBooking();
}

function renderBooking() {
  const daftar = ambil('booking', []);
  $('tabelBooking').innerHTML = daftar.length === 0
    ? '<tr><td colspan="5" class="text-center text-secondary">Belum ada pemesanan. Isi formulir di atas untuk memesan.</td></tr>'
    : daftar.map(b => `<tr><td>${b.nama}</td><td>${b.tanggal}</td><td>${b.jam} (${b.durasi} jam)</td><td>${rupiah(b.total)}</td>
        <td><button class="btn btn-sm btn-outline-danger" onclick="hapusBooking(${b.id})">Batalkan</button></td></tr>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const h = document.body.dataset.page;
  if (h === 'home') renderInfo();
  if (h === 'detail') renderDetail();
  if (h === 'register') $('formRegister').addEventListener('submit', prosesRegistrasi);
  if (h === 'login') $('formLogin').addEventListener('submit', prosesLogin);
  if (h === 'menu') { initMenu(); $('formBooking').addEventListener('submit', simpanBooking); }
});
