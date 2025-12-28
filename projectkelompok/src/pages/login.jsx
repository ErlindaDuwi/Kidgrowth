import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import axios from "axios"; 
import "./css/login.css";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        {
          username: username, // ✅ FIX: KIRIM USERNAME
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("RESPON API LOGIN:", res.data);

      // Simpan token jika ada
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      // Ambil data user
      const userData =
        res.data.user ||
        res.data.data ||
        res.data.profile ||
        null;

      if (!userData) {
        alert("Login gagal: data user tidak ditemukan.");
        return;
      }

      // Simpan user ke localStorage
      localStorage.setItem("user", JSON.stringify(userData));

      alert("Login Berhasil!");
      navigate("/dashboard");

    } catch (err) {
      console.error("ERROR LOGIN:", err);
      alert(err.response?.data?.message || "Login gagal");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* Kiri */}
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

        {/* Kanan */}
        <div className="login-right">
          <h2 className="login-title">Login</h2>
          <form className="login-form" onSubmit={handleLogin}>
            <input 
              type="text" 
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input 
              type="password" 
              placeholder="Password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <input type="checkbox" id="ingat" />
              <label htmlFor="ingat">Ingat saya</label>
            </div>
            <button type="submit" className="login-button">
              Login
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "12px", fontSize: "14px" }}>
            Belum punya akun?{" "}
            <a href="/register" style={{ color: "#66bb6a", fontWeight: "500" }}>
              Register Sekarang
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}
