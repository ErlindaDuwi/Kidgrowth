import React from "react";
import "./css/rewards.css";  
import Navbar from "../components/navbar"; 

function RewardPage() {
  const data = [
    { tanggal: "23/04/2028", aktivitas: "Mengisi Kuisioner", point: "+30" },
    { tanggal: "15/03/2028", aktivitas: "Stimulasi Data anak", point: "+20" },
    { tanggal: "01/03/2028", aktivitas: "Update Data anak", point: "+30" },
    { tanggal: "22/02/2028", aktivitas: "Mengisi data anak", point: "+20" },
  ];

  return (
    <div className="reward-container">
      {/* Navbar */}
      <Navbar />

      <div className="reward-main">
        <h2 className="reward-title">Sistem Reward Digital</h2>
        <p className="reward-desc">
          Dapatkan point setiap kali anda mengisi kuisioner untuk stimulasi dan
          perkembangan data anak anda
        </p>

        <div className="reward-content">
          {/* Box Point */}
          <div className="reward-box">
            <div className="reward-score">100</div>
          </div>

          {/* Info dan Tabel */}
          <div className="reward-info">
            <table className="reward-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Aktivitas</th>
                  <th>Point</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index}>
                    <td>{item.tanggal}</td>
                    <td>{item.aktivitas}</td>
                    <td>{item.point}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RewardPage;
