import React, { useState } from "react";
import Navbar from "../components/navbar";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./css/imunisasi.css";

const JadwalImunisasi = () => {
  const [date, setDate] = useState(new Date());

  const jadwal = [
    { nama: "Hepatitis B (Dosis 2)", tanggal: "20 Januari 2024" },
    { nama: "DTP (Dosis 3)", tanggal: "5 Februari 2024" },
    { nama: "Polio (Dosis 4)", tanggal: "2 April 2024" },
  ];

  return (
    <div className="jadwal-page">
      <Navbar />

      <div className="content">
        {/* ===== BAGIAN KIRI ===== */}
        <section className="left-section">
          <h2>
            Jadwal Imunisasi <span>& Reminder</span>
          </h2>
          <p className="subtext">
            Daftar jadwal imunisasi serta pengingat untuk si buah hati anda
          </p>

          {/* Kalender */}
          <div className="calendar-container">
            <Calendar
              onChange={setDate}
              value={date}
              calendarType="gregory"
              locale="id-ID"
            />
          </div>

          {/* Jadwal Imunisasi pindah ke bawah kalender */}
          <div className="right-section bawah-kiri">
            <h3>Jadwal Imunisasi</h3>
            <ul className="jadwal-list">
              {jadwal.map((item, idx) => (
                <li key={idx}>
                  <span className="check">✅</span>
                  <div className="jadwal-item">
                    <p className="nama">{item.nama}</p>
                    <p className="tanggal">{item.tanggal}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== BAGIAN TENGAH ===== */}
        <section className="middle-section">
          <div className="middle-content">
            <img
              src="/assets/imunisasi.png"
              alt="Ilustrasi imunisasi"
              className="imunisasi-img"
            />

            {/* Pengingat dipindah ke bawah gambar */}
            <div className="reminder-box bawah-gambar">
              <h4>🔔 Pengingat Imunisasi</h4>
              <p>Vaksin Polio Dosis ke-4</p>
              <button className="selesai-btn">Tandai sebagai selesai</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default JadwalImunisasi;
