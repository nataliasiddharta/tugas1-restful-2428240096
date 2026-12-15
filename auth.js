// Modul autentikasi (JWT). Dipasang di app.js tanpa mengubah rute yang sudah ada.
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ---------- Model User ----------
const userSchema = new mongoose.Schema(
  {
    nama: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    noHp: { type: String },
    alamat: {
      jalan: { type: String },
      kota: { type: String },
      kodePos: { type: String },
    },
    password: { type: String, required: true, select: false }, // hash bcrypt, tidak ikut query biasa
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);
const User = mongoose.models.User || mongoose.model("User", userSchema);

// ---------- Helper ----------
const gagal = (res, kode, message) =>
  res.status(kode).json({ status: "error", message, data: null });

const secret = () => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET belum diatur di environment");
  return process.env.JWT_SECRET;
};

const buatToken = (user) =>
  jwt.sign({ id: user._id, role: user.role, nama: user.nama }, secret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "2h",
  });

const tampilUser = (u) => ({ id: u._id, nama: u.nama, email: u.email, role: u.role });

// ---------- Middleware ----------
// Wajib login: header "Authorization: Bearer <token>"
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const [skema, token] = header.split(" ");
  if (skema !== "Bearer" || !token) return gagal(res, 401, "Token tidak ditemukan, silakan login");
  try {
    req.user = jwt.verify(token, secret());
    next();
  } catch (err) {
    if (err.message.includes("JWT_SECRET")) return next(err);
    return gagal(res, 401, "Token tidak valid atau sudah kedaluwarsa");
  }
}

// Khusus admin (dipakai setelah requireAuth)
function requireAdmin(req, res, next) {
  requireAuth(req, res, (err) => {
    if (err) return next(err);
    if (req.user.role !== "admin") return gagal(res, 403, "Hanya admin yang boleh melakukan aksi ini");
    next();
  });
}

// ---------- Rute /auth ----------
const router = express.Router();

// POST /auth/register : selalu membuat role "user" (admin dibuat lewat seed)
router.post("/register", async (req, res, next) => {
  try {
    const { nama, email, password, noHp, alamat } = req.body;
    if (!nama || !email || !password) return gagal(res, 400, "nama, email, dan password wajib diisi");
    if (String(password).length < 8) return gagal(res, 400, "Password minimal 8 karakter");

    const hash = await bcrypt.hash(String(password), 10);
    const user = await User.create({ nama, email, noHp, alamat, password: hash, role: "user" });
    res.status(201).json({ status: "success", message: "Registrasi berhasil", data: tampilUser(user) });
  } catch (err) {
    if (err.code === 11000) return gagal(res, 409, "Email sudah terdaftar");
    next(err);
  }
});

// POST /auth/login : mengembalikan token JWT
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return gagal(res, 400, "Email dan password wajib diisi");

    const user = await User.findOne({ email: String(email).toLowerCase() }).select("+password");
    const cocok = user && (await bcrypt.compare(String(password), user.password));
    if (!cocok) return gagal(res, 401, "Email atau password salah");

    res.json({ status: "success", message: "Login berhasil", token: buatToken(user), data: tampilUser(user) });
  } catch (err) {
    next(err);
  }
});

// GET /auth/me : data user dari token
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return gagal(res, 401, "User tidak ditemukan");
    res.json({ status: "success", data: tampilUser(user) });
  } catch (err) {
    next(err);
  }
});

module.exports = { router, requireAuth, requireAdmin, User };
