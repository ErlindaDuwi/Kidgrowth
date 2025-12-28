import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import "./css/aktivitas.css";

const Aktivitas = () => {
  const navigate = useNavigate();

  const [aktivitas, setAktivitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // =========================
  // FETCH DATA AKTIVITAS
  // =========================
  useEffect(() => {
    fetch("http://localhost:5000/api/aktivitas/aktivitas")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Gagal mengambil data aktivitas");
        }
        return res.json();
      })
      .then((data) => {
        setAktivitas(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Data aktivitas gagal dimuat");
        setLoading(false);
      });
  }, []);

  // =========================
  // KE HALAMAN DETAIL
  // =========================
  const handleDetailClick = (id) => {
    navigate(`/detailaktivitas/${id}`);
  };

  return (
    <div className="aktivitas-container">
      <Navbar />

      {/* ================= HEADER ================= */}
      <section className="header-section">
        <div className="text-content">
          <h1>
            Aktivitas Harian <br />
            <span>Si Kecil</span>
          </h1>
          <p>Rekomendasi aktivitas harian sesuai perkembangan si Kecil</p>
        </div>

        <div className="baby-images">
          <img src="/assets/baby.png" alt="Baby step" />
        </div>
      </section>

      {/* ================= LIST AKTIVITAS ================= */}
      <section className="aktivitas-rekomendasi">
        {loading && <p>Loading...</p>}

        {!loading && error && <p>{error}</p>}

        {!loading && !error && aktivitas.length === 0 && (
          <p>Data aktivitas belum tersedia</p>
        )}

        {!loading &&
          !error &&
          aktivitas.map((item) => (
            <div className="aktivitas-card" key={item.id}>
              <img
                src={item.gambar ? item.gambar : "/assets/default.png"}
                alt={item.judul}
              />

              <h3>{item.judul}</h3>

              <button
                className="btn-detail"
                onClick={() => handleDetailClick(item.id)}
              >
                Lihat Detail
              </button>
            </div>
          ))}
      </section>

      {/* ================= TAHAPAN PERKEMBANGAN (STATIS) ================= */}
      <section className="tahapan">
        <h2>Tahapan Perkembangan</h2>

        <div className="tahapan-list">
          <div className="tahapan-item">
            <img src="/assets/berguling.png" alt="berguling" />
            <h4>Berguling</h4>
            <p>3–4 Bulan</p>
          </div>

          <div className="tahapan-item">
            <img src="/assets/merangkak.png" alt="merangkak" />
            <h4>Merangkak</h4>
            <p>7–9 Bulan</p>
          </div>

          <div className="tahapan-item">
            <img src="/assets/duduk.png" alt="duduk" />
            <h4>Duduk</h4>
            <p>8–10 Bulan</p>
          </div>

          <div className="tahapan-item">
            <img src="/assets/berjalan.png" alt="berjalan" />
            <h4>Berjalan</h4>
            <p>12–14 Bulan</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aktivitas;
