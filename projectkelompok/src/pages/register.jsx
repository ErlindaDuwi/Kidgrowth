import React, { useState } from "react";
import axios from "axios";
import "./css/login.css";

export default function Register() {
  // State untuk form
  const [username, setUsername] = useState("");
  const [namaAnak, setNamaAnak] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // ✅ Validasi frontend (WAJIB)
    if (
      !username.trim() ||
      !namaAnak.trim() ||
      !tanggalLahir ||
      !email.trim() ||
      !password.trim()
    ) {
      alert("Semua field wajib diisi");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:5000/api/auth/register",
        {
          username: username.trim(),
          nama_anak: namaAnak.trim(),
          tanggal_lahir_anak: tanggalLahir,
          email: email.trim(),
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert("Register berhasil!");
      window.location.href = "/login";

    } catch (err) {
      console.error("ERROR REGISTER:", err);
      alert(err.response?.data?.message || "Register gagal");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Kiri - Ilustrasi */}
        <div className="login-left">
          <div className="login-logo">
            <img src="/assets/logo1.png" alt="Logo" />
          </div>
          <img
            src="/assets/gambar.png"
            alt="Mom and Child"
            className="login-image"
          />
        </div>

        {/* Kanan - Form */}
        <div className="login-right">
          <h2 className="login-title">Register</h2>
          <form className="login-form" onSubmit={handleRegister}>
            <input 
              type="text" 
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input 
              type="text" 
              placeholder="Nama Anak"
              value={namaAnak}
              onChange={(e) => setNamaAnak(e.target.value)}
              required
            />
            <input 
              type="date" 
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
              required
            />
            <input 
              type="email" 
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input 
              type="password" 
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="login-button">
              Create Account
            </button>
          </form>
          <p style={{ textAlign: "center", marginTop: "12px", fontSize: "14px" }}>
            Sudah punya akun?{" "}
            <a href="/login" style={{ color: "#66bb6a", fontWeight: "500" }}>
              Login Sekarang
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
