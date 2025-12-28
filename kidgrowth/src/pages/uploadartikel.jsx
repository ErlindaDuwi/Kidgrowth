import React, { useState } from "react";
import "./css/uploadartikel.css";
import { useNavigate } from "react-router-dom"; // ✅ Tambahkan ini

function UploadArtikel() {
  const [judul, setJudul] = useState("");
  const [konten, setKonten] = useState("");
  const [gambar, setGambar] = useState(null);
  const navigate = useNavigate(); // ✅ Hook untuk kembali

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      judul,
      konten,
      gambar,
    });
    alert("Artikel berhasil disimpan!");
  };

  const handleBack = () => {
    navigate(-1); // ✅ Kembali ke halaman sebelumnya
  };

  return (
    <div className="upload-container">
      <div className="upload-card">
        <h2>Upload Artikel Baru</h2>
        <form onSubmit={handleSubmit}>
          <label>Judul Artikel:</label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            required
          />

          <label>Isi Konten:</label>
          <textarea
            rows="6"
            value={konten}
            onChange={(e) => setKonten(e.target.value)}
            required
          ></textarea>

          <label>Upload Gambar:</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setGambar(e.target.files[0])}
          />

          {/* ✅ Tombol kembali */}
          <button
            type="button"
            className="btn-kembali"
            onClick={handleBack}
          >
            Kembali
          </button>

          <button type="submit" className="btn-simpan">
            Simpan Artikel
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadArtikel;
