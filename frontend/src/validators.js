// Aturan validasi sisi klien. Setiap fungsi mengembalikan objek { "path.field": "pesan error" }.
// Key memakai notasi titik agar cocok dengan state bersarang, mis. "alamat.kota".

const kosong = (v) => v == null || String(v).trim() === ''
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const jamRegex = /^([01]\d|2[0-3]):[0-5]\d$/

export function validateRegister(v) {
  const e = {}
  if (kosong(v.nama)) e.nama = 'Nama wajib diisi'
  else if (v.nama.trim().length < 3) e.nama = 'Nama minimal 3 karakter'

  if (kosong(v.email)) e.email = 'Email wajib diisi'
  else if (!emailRegex.test(v.email)) e.email = 'Format email tidak valid'

  if (kosong(v.noHp)) e.noHp = 'No. HP wajib diisi'
  else if (!/^(\+62|62|0)8\d{7,11}$/.test(v.noHp)) e.noHp = 'Gunakan format Indonesia, mis. 081234567890'

  if (!v.password) e.password = 'Password wajib diisi'
  else if (v.password.length < 8) e.password = 'Password minimal 8 karakter'
  else if (!/[A-Za-z]/.test(v.password) || !/\d/.test(v.password)) e.password = 'Password harus mengandung huruf dan angka'

  if (!v.konfirmasiPassword) e.konfirmasiPassword = 'Konfirmasi password wajib diisi'
  else if (v.konfirmasiPassword !== v.password) e.konfirmasiPassword = 'Konfirmasi password tidak sama'

  if (kosong(v.alamat.jalan)) e['alamat.jalan'] = 'Jalan wajib diisi'
  if (kosong(v.alamat.kota)) e['alamat.kota'] = 'Kota wajib diisi'
  if (kosong(v.alamat.kodePos)) e['alamat.kodePos'] = 'Kode pos wajib diisi'
  else if (!/^\d{5}$/.test(v.alamat.kodePos)) e['alamat.kodePos'] = 'Kode pos harus 5 digit angka'

  if (!v.setuju) e.setuju = 'Anda harus menyetujui syarat dan ketentuan'
  return e
}

export function validateCourse(v) {
  const e = {}
  if (kosong(v.kode)) e.kode = 'Kode wajib diisi'
  else if (!/^[A-Za-z]{2,4}\d{3}$/.test(v.kode.trim())) e.kode = 'Format kode: 2-4 huruf + 3 angka, mis. SI302'

  if (kosong(v.namaMatkul)) e.namaMatkul = 'Nama mata kuliah wajib diisi'

  if (kosong(v.sks)) e.sks = 'SKS wajib diisi'
  else if (!Number.isInteger(Number(v.sks)) || Number(v.sks) < 1 || Number(v.sks) > 6) e.sks = 'SKS harus bilangan bulat 1-6'

  if (kosong(v.semester)) e.semester = 'Semester wajib diisi'
  else if (!Number.isInteger(Number(v.semester)) || Number(v.semester) < 1 || Number(v.semester) > 8) e.semester = 'Semester harus bilangan bulat 1-8'

  if (kosong(v.dosenPengampu)) e.dosenPengampu = 'Pilih dosen pengampu'

  if (kosong(v.jadwal.hari)) e['jadwal.hari'] = 'Hari wajib dipilih'
  if (kosong(v.jadwal.jamMulai)) e['jadwal.jamMulai'] = 'Jam mulai wajib diisi'
  else if (!jamRegex.test(v.jadwal.jamMulai)) e['jadwal.jamMulai'] = 'Format jam HH:MM'
  if (kosong(v.jadwal.jamSelesai)) e['jadwal.jamSelesai'] = 'Jam selesai wajib diisi'
  else if (!jamRegex.test(v.jadwal.jamSelesai)) e['jadwal.jamSelesai'] = 'Format jam HH:MM'
  else if (!e['jadwal.jamMulai'] && v.jadwal.jamSelesai <= v.jadwal.jamMulai) e['jadwal.jamSelesai'] = 'Jam selesai harus setelah jam mulai'
  if (kosong(v.jadwal.ruangan)) e['jadwal.ruangan'] = 'Ruangan wajib diisi'
  return e
}

export function validateLogin(v) {
  const e = {}
  if (kosong(v.email)) e.email = 'Email wajib diisi'
  else if (!emailRegex.test(v.email)) e.email = 'Format email tidak valid'
  if (!v.password) e.password = 'Password wajib diisi'
  return e
}
