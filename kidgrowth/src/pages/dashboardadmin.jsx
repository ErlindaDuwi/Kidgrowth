import React from "react";
import Sidebar from "../components/sidebar";
import "./css/dashboardadmin.css";

function dashboardadmin() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h2 className="welcome-text">Selamat Datang, Admin</h2>

        <div className="stats-container">
          <div className="stat-box">
            <p>Jumlah Admin</p>
            <h3>5</h3>
          </div>

          <div className="stat-box">
            <p>Jumlah Pengguna</p>
            <h3>15</h3>
          </div>

          <div className="stat-box">
            <p>Jumlah Artikel</p>
            <h3>8</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default dashboardadmin;
