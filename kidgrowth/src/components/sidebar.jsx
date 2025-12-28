import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../pages/css/sidebar.css";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    // { name: "Dashboard Admin", path: "/dashboardadmin" },
    { name: "Daftar Pengguna", path: "/daftarpengguna" },
    { name: "Admin", path: "/daftaradmin" },
    { name: "Artikel", path: "/artikel" },
    { name: "Hasil Kuis", path: "/hasilkuis" },
    { name: "Hasil Cek", path: "/hasilcek" },
    { name: "Aktivitas", path: "/aktivitas" },
  ];

  return (
    <div className="sidebar">
      {/* Bagian Logo */}
      <div className="logo-section">
        <img
          src="/assets/logo1.png"
          alt="Kidgrowth Logo"
          className="logo"
        />
      </div>

      {/* Bagian Menu Navigasi */}
      <ul className="menu">
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={location.pathname === item.path ? "active" : ""}
          >
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
