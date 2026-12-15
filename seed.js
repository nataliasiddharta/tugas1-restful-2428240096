// Mengisi data contoh (sama seperti screenshot pengujian). Aman dijalankan berulang kali.
// Jalankan: node seed.js
require("dotenv").config();
require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");

(async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  const db = conn.connection.db;
  const now = new Date();

  await db.collection("dosens").updateOne(
    { nidn: "0214058001" },
    { $set: { nama: "Nur Rachmat, M.Kom.", email: "nur.rachmat@mdp.ac.id" } },
    { upsert: true }
  );
  const dosen = await db.collection("dosens").findOne({ nidn: "0214058001" });

  const courses = [
    {
      kode: "SI302", namaMatkul: "Basis Data", sks: 2, semester: 3,
      jadwal: [{ hari: "Rabu", jamMulai: "10:30", jamSelesai: "12:00", ruangan: "Ruang Teori 2" }],
    },
    {
      kode: "SI501", namaMatkul: "Pengembangan Aplikasi Web II", sks: 4, semester: 5,
      jadwal: [{ hari: "Senin", jamMulai: "07:30", jamSelesai: "10:00", ruangan: "Lab Komputer 3" }],
    },
  ];

  for (const c of courses) {
    c.jadwal = c.jadwal.map((j) => ({ _id: new mongoose.Types.ObjectId(), ...j }));
    await db.collection("courses").updateOne(
      { kode: c.kode },
      {
        $set: { ...c, dosenPengampu: dosen._id, updatedAt: now },
        $setOnInsert: { createdAt: now, __v: 0 },
      },
      { upsert: true }
    );
  }

  // Akun admin (email & password dari .env, tidak ditulis di kode)
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const hash = await require("bcryptjs").hash(process.env.ADMIN_PASSWORD, 10);
    await db.collection("users").updateOne(
      { email: process.env.ADMIN_EMAIL.toLowerCase() },
      {
        $set: { nama: "Administrator", role: "admin", password: hash, updatedAt: now },
        $setOnInsert: { createdAt: now, __v: 0 },
      },
      { upsert: true }
    );
    console.log("Admin siap:", process.env.ADMIN_EMAIL);
  }

  console.log("Seed selesai: dosen =", await db.collection("dosens").countDocuments(),
    ", courses =", await db.collection("courses").countDocuments());
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
