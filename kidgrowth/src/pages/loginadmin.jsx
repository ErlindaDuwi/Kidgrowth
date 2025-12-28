import React, { useState } from "react";
import "./css/loginadmin.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ============================
  // HANDLE LOGIN ADMIN
  // ============================
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Username dan password wajib diisi");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/admin/login",
        {
          username: username,
          password: password,
        }
      );

      // ============================
      // LOGIN BERHASIL
      // ============================
      if (res.data && res.data.success) {
        localStorage.setItem("admin_token", res.data.access_token);
        localStorage.setItem(
          "admin_data",
          JSON.stringify(res.data.admin)
        );

        alert(res.data.message);
        navigate("/daftarpengguna");
      } else {
        // fallback (jarang terjadi)
        alert(res.data.message || "Login gagal");
      }

    } catch (error) {
      console.error("LOGIN ERROR:", error);

      // ============================
      // TANGKAP RESPONSE DARI BACKEND
      // ============================
      if (error.response && error.response.data) {
        alert(error.response.data.message);
      } else {
        alert("Tidak dapat terhubung ke server");
      }

    } finally {
      setLoading(false);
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
          <h2 className="login-title">Login Admin</h2>

          <form className="login-form" onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <input type="checkbox" id="ingat" />
              <label htmlFor="ingat">Ingat saya</label>
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
