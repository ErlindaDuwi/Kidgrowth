import React, { Fragment, useEffect, useState } from "react";
import "./css/dashboard.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();

  // STATE USER (otomatis dari localStorage)
  const [user, setUser] = useState(null);

  // STATE ARTIKEL
  const [articles, setArticles] = useState([]);

  // STATE HAMBURGER MENU
  const [isOpen, setIsOpen] = useState(false);

  // STATE DROPDOWN PROFIL
  const [openProfile, setOpenProfile] = useState(false);

  // Ambil user saat mount
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || null;
    setUser(storedUser);
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);       // update state
    setOpenProfile(false);   // pastikan dropdown tertutup
    navigate("/dashboard");
  };

  // FETCH ARTIKEL
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/artikel/")
      .then((res) => setArticles(res.data))
      .catch((err) => console.error("Error fetching articles:", err));
  }, []);

  return (
    <Fragment>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <img src="/assets/logo1.png" alt="LOGO" />
        </div>

        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#fitur">Fitur</a></li>
          <li><a href="#tentang-kami">Tentang Kami</a></li>
          <li><a href="#artikel">Artikel</a></li>

          {/* TOMBOL LOGIN JIKA BELUM LOGIN */}
          {!user && (
            <li>
              <button
                className="login-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </li>
          )}

          {/* PROFILE + DROPDOWN JIKA USER LOGIN */}
          {user && (
            <li className="nav-user-wrapper">
              <div
                className="nav-user-box"
                onClick={() => setOpenProfile(!openProfile)}
              >
                <img
                  src={user?.foto_profile_url || "/assets/profile1.png"}
                  alt="Foto"
                  className="nav-user-photo"
                />
                <span className="nav-user-name">{user?.username}</span>
              </div>

              {openProfile && (
                <div className="nav-user-dropdown">
                  <button
                    className="dropdown-item"
                    onClick={() => navigate("/profile")}
                  >
                    Profile
                  </button>
                  <button
                    className="dropdown-item"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </li>
          )}
        </ul>
      </nav>

      {/* MAIN CONTENT */}
      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-text">
            <h1>
              Memantau <br />
              <span>Tumbuh Kembang </span> Anak
            </h1>

            {user && (
              <p style={{ fontWeight: "bold", fontSize: "18px", marginTop: "10px" }}>
                Selamat datang, {user.username}!
              </p>
            )}

            <p>
              Kidgrowth hadir membantu orang tua memantau tumbuh kembang anak secara optimal.
            </p>
          </div>

          <div className="hero-image">
            <img src="/assets/gambarkidgrowth.png" alt="Hero" />
          </div>
        </section>

        {/* FITUR */}
        <section className="about" id="fitur">
          <h2>Fitur Kidgrowth</h2>
          <p>Fitur interaktif, edukatif, dan menyenangkan untuk mendukung tumbuh kembang si kecil.</p>

          <div className="about-cards">
            <div className="card orange" onClick={() => navigate("/cektumbuhkembang")}>
              <h3>Cek Tumbuh Kembang</h3>
              <p>Kenali Pertumbuhan Anak Mulai Dari Sekarang.</p>
              <img src="/assets/tumbuhkembang.png" alt="Rewards" />
            </div>

            <div className="card green" onClick={() => navigate("/kuiz")}>
              <h3>Kuiz Edukatif</h3>
              <p>Kuiz untuk meningkatkan pengetahuan orang tua.</p>
              <img src="/assets/kuiz.png" alt="Kuiz" />
            </div>

            <div className="card yellow" onClick={() => navigate("/aktivitas")}>
              <h3>Aktivitas Harian</h3>
              <p>Rekomendasi aktivitas sesuai usia anak.</p>
              <img src="/assets/aktivitas.png" alt="Aktivitas" />
            </div>
          </div>
        </section>

        {/* TENTANG KAMI */}
        <section className="how-it-works" id="tentang-kami">
          <div className="how-image">
            <img src="/assets/Dokter.png" alt="Dokter" />
          </div>
          <div className="how-text">
            <h2>Bagaimana Kidgrowth bekerja</h2>
            <p>
              Dengan fitur edukasi dan grafik yang interaktif, orang tua dapat memantau tumbuh kembang anak dengan mudah.
            </p>
          </div>
        </section>

        {/* ARTIKEL */}
        <section className="article-section" id="artikel">
          <div className="features-container">
            {articles.map((item, index) => (
              <div className="feature-card article-card" key={index}>
                <img src={item.gambar} alt={item.judul} />
                <h3>{item.judul}</h3>
                <p className="text-justify">
                  {item.konten?.substring(0, 150)}...
                </p>

                {/* Link artikel aman */}
                {item.link && (
                  <a 
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="read-more-btn"
                  >
                    Baca Selengkapnya
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <h3>Find On Social Media</h3>
            <div className="social-icons">
              <a href="#"><img src="/assets/instagram.png" alt="Instagram" /></a>
              <a href="#"><img src="/assets/linkedln.png" alt="LinkedIn" /></a>
              <a href="#"><img src="/assets/facebook.png" alt="Facebook" /></a>
              <a href="#"><img src="/assets/tiktok.png" alt="TikTok" /></a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Contact Us</h3>
            <p>Kidgrowth</p>
            <p>Kidgrowth@gmail.com</p>
          </div>

          <div className="footer-column">
            <h3>About Us</h3>
            <p>
              Kidgrowth mendukung orang tua memantau tumbuh kembang anak,
              karena setiap anak unik dan berharga.
            </p>
          </div>
        </div>
        <hr />
        <p className="footer-bottom">© 2025 Kidgrowth. All rights reserved</p>
      </footer>
    </Fragment>
  );
}

export default Dashboard;
