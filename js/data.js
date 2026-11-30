// Data dummy (juga menjadi acuan CRUD API pada Project 2)
const WARNA = { basket:'#c8802f', padel:'#0fa89a', badminton:'#d4c722', umum:'#1c2127' };

const INFO = [
  { id:'tentang', warna:WARNA.umum, judul:'Tentang ArenaBook',
    ringkas:'Platform sewa lapangan olahraga online sejak 2024.',
    isi:'ArenaBook membantu kamu menyewa lapangan basket, padel, dan badminton tanpa telepon atau antre. Pilih lapangan, pilih jam, lalu main. Semua jadwal tampil real-time sehingga tidak ada bentrok pemesanan.',
    fakta:[['Lokasi','Jakarta & sekitarnya'],['Jam operasional','06.00 – 23.00 WIB'],['Kontak','halo@arenabook.id']],
    poin:['Jadwal lapangan real-time','Konfirmasi pemesanan instan','Pembatalan gratis maksimal H-1'] },
  { id:'basket', warna:WARNA.basket, judul:'Lapangan Basket',
    ringkas:'Lapangan indoor lantai parket, ring standar FIBA.',
    isi:'Lapangan basket indoor berlantai parket dengan pencahayaan merata dan ring berstandar FIBA. Cocok untuk latihan tim, sparring, maupun main santai bersama teman.',
    fakta:[['Harga','Rp150.000 / jam'],['Kapasitas','Hingga 20 orang'],['Lantai','Parket indoor']],
    poin:['Papan skor digital','Ruang ganti & loker','Bola dapat disewa'] },
  { id:'padel', warna:WARNA.padel, judul:'Lapangan Padel',
    ringkas:'Lapangan berdinding kaca untuk permainan ganda.',
    isi:'Lapangan padel berdinding kaca tempered dengan rumput sintetis berkualitas. Tersedia raket dan bola untuk pemula yang ingin mencoba olahraga yang sedang naik daun ini.',
    fakta:[['Harga','Rp300.000 / jam'],['Kapasitas','4 pemain (ganda)'],['Permukaan','Rumput sintetis']],
    poin:['Sewa raket Rp25.000','Lampu LED malam hari','Area tunggu ber-AC'] },
  { id:'badminton', warna:WARNA.badminton, judul:'Lapangan Badminton',
    ringkas:'Lapangan karpet vinyl dengan jaring standar BWF.',
    isi:'Lapangan badminton indoor berlantai karpet vinyl anti selip dengan tinggi plafon ideal dan jaring standar BWF. Tersedia beberapa lapangan sekaligus untuk turnamen komunitas.',
    fakta:[['Harga','Rp60.000 / jam'],['Kapasitas','2–4 pemain'],['Lantai','Karpet vinyl']],
    poin:['Shuttlecock dijual di tempat','Tribun penonton','Diskon paket 4 jam'] },
  { id:'cara', warna:WARNA.umum, judul:'Cara Pemesanan',
    ringkas:'Empat langkah dari daftar sampai main.',
    isi:'Memesan lapangan di ArenaBook cukup dilakukan dalam beberapa langkah singkat langsung dari website.',
    fakta:[['Langkah 1','Daftar akun'],['Langkah 2','Login'],['Langkah 3','Pilih lapangan, tanggal, jam']],
    poin:['Daftar atau login ke akun kamu','Buka Menu Utama dan pilih lapangan','Tentukan tanggal, jam, dan durasi','Simpan pemesanan dan datang tepat waktu'] },
  { id:'promo', warna:WARNA.umum, judul:'Promo & Member',
    ringkas:'Diskon jam sepi dan harga khusus komunitas.',
    isi:'Main di jam sepi lebih hemat. ArenaBook juga menyediakan harga khusus untuk komunitas dan pelajar dengan kartu identitas yang berlaku.',
    fakta:[['Jam sepi','Diskon 20% (09.00–15.00)'],['Pelajar','Diskon 10%'],['Komunitas','Hubungi admin']],
    poin:['Promo berlaku Senin–Jumat','Tidak dapat digabung dengan promo lain','Syarat dan ketentuan berlaku'] }
];

const LAPANGAN = [
  { id:1, nama:'Basket Court A', jenis:'basket', harga:150000 },
  { id:2, nama:'Basket Court B', jenis:'basket', harga:150000 },
  { id:3, nama:'Padel Court 1', jenis:'padel', harga:300000 },
  { id:4, nama:'Padel Court 2', jenis:'padel', harga:300000 },
  { id:5, nama:'Badminton Court 1', jenis:'badminton', harga:60000 },
  { id:6, nama:'Badminton Court 2', jenis:'badminton', harga:60000 }
];
