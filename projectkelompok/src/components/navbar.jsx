import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../pages/css/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [openProfile, setOpenProfile] = useState(false);

  // AMBIL USER SAAT ROUTE BERUBAH
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location.pathname]);

  // DENGARKAN EVENT USER UPDATE
  useEffect(() => {
    const handleUserUpdated = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    window.addEventListener("userUpdated", handleUserUpdated);
    return () =>
      window.removeEventListener("userUpdated", handleUserUpdated);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/dashboard");
  };

  const isActive = (path) => {
    if (location.pathname.startsWith("/detailaktivitas")) {
      return path === "/aktivitas";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo">
        <img src="/assets/logo1.png" alt="Kidgrowth" className="logo-img" />
      </div>

      {/* MENU */}
      <ul className="nav-links">
        <li className={isActive("/dashboard") ? "active" : ""}>
          <Link to="/dashboard">Home</Link>
        </li>

        {/* ====== REWARDS (DISABLED) ====== */}
        {/*
        <li className={isActive("/rewards") ? "active" : ""}>
          <Link to="/rewards">Rewards</Link>
        </li>
        */}

        <li className={isActive("/kuiz") ? "active" : ""}>
          <Link to="/kuiz">Kuis</Link>
        </li>

        <li className={isActive("/cektumbuhkembang") ? "active" : ""}>
          <Link to="/cektumbuhkembang">Cek Tumbuh Kembang</Link>
        </li>

        <li className={isActive("/aktivitas") ? "active" : ""}>
          <Link to="/aktivitas">Aktivitas</Link>
        </li>

        {/* ====== IMUNISASI (DISABLED) ====== */}
        {/*
        <li className={isActive("/imunisasi") ? "active" : ""}>
          <Link to="/imunisasi">Jadwal Imunisasi</Link>
        </li>
        */}

        {/* LOGIN */}
        {!user && (
          <li>
            <Link to="/login" className="login-btn">
              Login
            </Link>
          </li>
        )}

        {/* USER PROFILE */}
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
                <button className="dropdown-item" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
