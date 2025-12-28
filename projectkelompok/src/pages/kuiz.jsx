import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ untuk pindah halaman
import "./css/kuiz.css";
import Navbar from "../components/navbar";

function Kuis() {
  const navigate = useNavigate();

  // Daftar kuis
  const [kuisList] = useState([
    { judul: "Apa saja Nutrisi penting untuk si kecil?", status: "Baru!" },
    { judul: "Pertumbuhan Tinggi dan Berat Ideal Si Kecil", status: "Baru!" },
    { judul: "Kenali Ciri Anak Kekurangan Gizi", status: "Baru!" },
    { judul: "Bagaimana Melatih Anak Agar Cepat Bicara?", status: "Baru!" },
  ]);

  // State pencarian
  const [searchTerm, setSearchTerm] = useState("");

  // Ubah teks pencarian
  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Mencegah reload saat submit
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  // Filter hasil kuis sesuai pencarian
  const filteredKuis = kuisList.filter((kuis) =>
    kuis.judul.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pindah ke halaman kuizform saat klik tombol "Baru!"
  const handleKuisClick = (judulKuis) => {
    navigate("/kuizform", { state: { judul: judulKuis } });
  };

  return (
    <>
      <Navbar />

      <div className="kuis-container">
        <h1 className="title">Kuis Edukatif Ibu!</h1>
        <p className="subtitle">
          Kuis untuk memberikan pengetahuan ibu terkait perkembangan si buah hati
        </p>

        {/* ======= Pencarian ======= */}
        <div className="search-section">
          <h3 className="search-title">Cari Kuis</h3>
          <form onSubmit={handleSubmit} className="search-form">
            <input
              type="text"
              placeholder="Cari kuis..."
              value={searchTerm}
              onChange={handleChange}
            />
            <button type="submit">Cari</button>
          </form>
        </div>

        {/* ======= Daftar Kuis ======= */}
        <div className="kuis-list">
          {filteredKuis.length > 0 ? (
            filteredKuis.map((kuis, index) => (
              <div key={index} className="kuis-item">
                <p>{kuis.judul}</p>
                <button
                  className="badge"
                  onClick={() => handleKuisClick(kuis.judul)} // ✅ Klik di sini baru pindah
                >
                  {kuis.status}
                </button>
              </div>
            ))
          ) : (
            <p className="no-result">Kuis tidak ditemukan.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default Kuis;
