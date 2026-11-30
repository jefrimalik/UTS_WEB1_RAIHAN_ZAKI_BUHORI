const express = require('express');
const app = express();
app.use(express.json());

// Data dummy (sama dengan Project 1)
let lapangan = [
  { id: 1, nama: 'Basket Court A', jenis: 'basket', harga: 150000 },
  { id: 2, nama: 'Basket Court B', jenis: 'basket', harga: 150000 },
  { id: 3, nama: 'Padel Court 1', jenis: 'padel', harga: 300000 },
  { id: 4, nama: 'Padel Court 2', jenis: 'padel', harga: 300000 },
  { id: 5, nama: 'Badminton Court 1', jenis: 'badminton', harga: 60000 },
  { id: 6, nama: 'Badminton Court 2', jenis: 'badminton', harga: 60000 }
];
let nextId = 7;
const JENIS = ['basket', 'padel', 'badminton'];

function valid(b) {
  if (!b.nama || !JENIS.includes(b.jenis) || typeof b.harga !== 'number' || b.harga <= 0)
    return 'nama wajib, jenis (basket/padel/badminton), harga angka > 0';
  return null;
}

// READ semua (opsional filter ?jenis=padel)
app.get('/api/lapangan', (req, res) => {
  const data = req.query.jenis ? lapangan.filter(l => l.jenis === req.query.jenis) : lapangan;
  res.json({ status: 'success', data });
});

// READ satu
app.get('/api/lapangan/:id', (req, res) => {
  const l = lapangan.find(x => x.id === Number(req.params.id));
  if (!l) return res.status(404).json({ status: 'error', message: 'Lapangan tidak ditemukan' });
  res.json({ status: 'success', data: l });
});

// CREATE
app.post('/api/lapangan', (req, res) => {
  const err = valid(req.body);
  if (err) return res.status(400).json({ status: 'error', message: err });
  const baru = { id: nextId++, nama: req.body.nama, jenis: req.body.jenis, harga: req.body.harga };
  lapangan.push(baru);
  res.status(201).json({ status: 'success', data: baru });
});

// UPDATE
app.put('/api/lapangan/:id', (req, res) => {
  const l = lapangan.find(x => x.id === Number(req.params.id));
  if (!l) return res.status(404).json({ status: 'error', message: 'Lapangan tidak ditemukan' });
  const err = valid(req.body);
  if (err) return res.status(400).json({ status: 'error', message: err });
  l.nama = req.body.nama; l.jenis = req.body.jenis; l.harga = req.body.harga;
  res.json({ status: 'success', data: l });
});

// DELETE
app.delete('/api/lapangan/:id', (req, res) => {
  const i = lapangan.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ status: 'error', message: 'Lapangan tidak ditemukan' });
  const [hapus] = lapangan.splice(i, 1);
  res.json({ status: 'success', message: 'Lapangan dihapus', data: hapus });
});

app.listen(3000, () => console.log('API berjalan di http://localhost:3000'));
