import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "./css/daftarpengguna.css";

function HasilCekTumbuh() {
  const [results, setResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // =============================
  // AMBIL DATA HASIL CEK TUMBUH
  // =============================
  useEffect(() => {
    const fetchResults = async () => {
      const token = localStorage.getItem("admin_token");

      if (!token) {
        alert("Token tidak ditemukan, silakan login ulang");
        navigate("/loginadmin");
        return;
      }

      try {
        const res = await axios.get(
          "http://127.0.0.1:5000/api/admin/cektumbuh/results",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setResults(res.data.data);
      } catch (err) {
        console.error(err);
        alert("Gagal memuat hasil cek tumbuh kembang");
        localStorage.clear();
        navigate("/loginadmin");
      }
    };

    fetchResults();
  }, [navigate]);

  // =============================
  // FILTER SEARCH
  // =============================
  const filteredResults = results.filter((item) =>
    item.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.nama_anak?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.kategori?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-admin">
      <Sidebar />

      <div className="content">

        <div className="user-section">
          <h3>Hasil Cek Tumbuh Kembang Anak</h3>

          <div className="search-box">
            <input
              type="text"
              placeholder="Cari username, nama anak, atau kategori"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <table className="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nama Anak</th>
                <th>Jenis Kelamin</th>
                <th>Tanggal Lahir</th>
                <th>Umur (Tahun)</th>
                <th>Berat Badan</th>
                <th>Tinggi Badan</th>
                <th>Lingkar Kepala</th>
                <th>Status</th>
                <th>Keterangan</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.nama_anak}</td>
                  <td>{item.jenis_kelamin}</td>
                  <td>{item.tanggal_lahir}</td>
                  <td>{item.umur_bulan}</td>
                  <td>{item.berat_badan}</td>
                  <td>{item.tinggi_badan}</td>
                  <td>{item.lingkar_kepala}</td>
                  <td>{item.status}</td>
                  <td>{item.keterangan}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredResults.length === 0 && (
            <p style={{ marginTop: "10px" }}>Data tidak ditemukan</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default HasilCekTumbuh;
