import React, { useState } from "react";
import Navbar from "../components/navbar";
import "./css/cektumbuhkembang.css";

function CekTumbuhKembang() {
  // ===== STATE INPUT =====
  const [nama, setNama] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("Laki - Laki");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [berat, setBerat] = useState("");
  const [lingkarKepala, setLingkarKepala] = useState("");

  // ===== STATE LOGIC =====
  const [showPopup, setShowPopup] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [hasilTerakhir, setHasilTerakhir] = useState(null);
  const [loading, setLoading] = useState(false);

  // ===== SUBMIT FORM =====
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      nama_anak: nama,
      jenis_kelamin: jenisKelamin === "Laki - Laki" ? "L" : "P",
      tanggal_lahir: tanggalLahir,
      berat_badan: parseFloat(berat),
      tinggi_badan: parseFloat(tinggi),
      lingkar_kepala: parseFloat(lingkarKepala) || 0,
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/cektumbuh/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

     if (response.ok) {
      setHasil(result.data);          // untuk popup
      setHasilTerakhir(result.data); // ✅ SIMPAN HASIL TERAKHIR
      setShowPopup(true);
    } else {
        alert("Gagal: " + result.msg);
      }
    } catch (error) {
      alert("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="cek-container">
        <h1 className="title">Cek Tumbuh Kembang</h1>

        {/* ===== FORM ===== */}
        <form className="cek-form" onSubmit={handleSubmit}>
          <label>Nama Anak</label>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
            placeholder="Masukkan nama anak"
          />

          <label>Jenis Kelamin</label>
          <div className="gender-buttons">
            <button
              type="button"
              className={`gender-btn ${
                jenisKelamin === "Laki - Laki" ? "active" : ""
              }`}
              onClick={() => setJenisKelamin("Laki - Laki")}
            >
              Laki - Laki
            </button>
            <button
              type="button"
              className={`gender-btn ${
                jenisKelamin === "Perempuan" ? "active" : ""
              }`}
              onClick={() => setJenisKelamin("Perempuan")}
            >
              Perempuan
            </button>
          </div>

          <div className="form-grid">
            <div>
              <label>Tanggal Lahir</label>
              <input
                type="date"
                value={tanggalLahir}
                onChange={(e) => setTanggalLahir(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Berat Badan (Kg)</label>
              <input
                type="number"
                step="0.1"
                value={berat}
                onChange={(e) => setBerat(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Tinggi Badan (Cm)</label>
              <input
                type="number"
                step="0.1"
                value={tinggi}
                onChange={(e) => setTinggi(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Lingkar Kepala (Cm)</label>
              <input
                type="number"
                step="0.1"
                value={lingkarKepala}
                onChange={(e) => setLingkarKepala(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Menghitung..." : "Lihat Hasil"}
          </button>
        </form>
      </div>
      {hasilTerakhir && (
          <div className="hasil-wrapper">
            <div className="hasil-card">

              <h2 className="hasil-title">Hasil Cek Terakhir</h2>

              <div className="hasil-content">
                <p><strong>Nama Anak:</strong> {hasilTerakhir.nama_anak}</p>
                <p><strong>Umur:</strong> {hasilTerakhir.umur_text}</p>

                <p>
                  <strong>Status Tinggi:</strong>
                  <span
                    className={`status ${
                      hasilTerakhir.status_tinggi.includes("Normal")
                        ? "normal"
                        : "warning"
                    }`}
                  >
                    {hasilTerakhir.status_tinggi}
                  </span>
                </p>

                <p><strong>Status Gizi:</strong> {hasilTerakhir.status_gizi}</p>

                <div className="hasil-saran">
                  <strong>💡 Saran:</strong>
                  <p>{hasilTerakhir.saran}</p>
                </div>
              </div>

            </div>
          </div>
        )}
      {/* ===== POPUP HASIL ===== */}
      {showPopup && hasil && (
        <div className="hasil-overlay">
          <div className="hasil-card">

            <h1 className="hasil-title">
              Hasil Cek Tumbuh Kembang Anak
            </h1>

            <div className="hasil-content">
              <p><strong>Nama Anak:</strong> {hasil.nama_anak}</p>
              <p><strong>Umur:</strong> {hasilTerakhir.umur_text}</p>

              <p>
                <strong>Status Tinggi:</strong>
                <span
                  className={`status ${
                    hasil.status_tinggi.includes("Normal")
                      ? "normal"
                      : "warning"
                  }`}
                >
                  {hasil.status_tinggi}
                </span>
              </p>

              <p><strong>Status Gizi:</strong> {hasil.status_gizi}</p>

              <div className="hasil-box">
                <strong>Kategori:</strong>
                <p>
                  {hasil.status_tinggi.includes("Normal")
                    ? "Normal – Pertumbuhan anak sesuai usia."
                    : "Perlu perhatian – Tinggi badan di bawah standar usia."}
                </p>
              </div>

              <div className="hasil-saran">
                <strong>💡 Saran:</strong>
                <p>{hasil.saran}</p>
              </div>
            </div>

            <div className="hasil-actions">
              <button
                className="btn-secondary"
                onClick={() => setShowPopup(false)}
              >
                Tutup
              </button>

              <button
                className="btn-primary"
                onClick={() => {
                  setShowPopup(false);
                  setNama("");
                  setTanggalLahir("");
                  setBerat("");
                  setTinggi("");
                  setLingkarKepala("");
                }}
              >
                Cek Ulang
              </button>
            </div>
            
          </div>
        </div>
      )}
    </>
  );
}

export default CekTumbuhKembang;
