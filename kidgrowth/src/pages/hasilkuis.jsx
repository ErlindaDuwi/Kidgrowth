import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "./css/daftarpengguna.css";

function HasilKuisAdmin() {
  const [quizResults, setQuizResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  // =============================
  // AMBIL DATA HASIL KUIS
  // =============================
  useEffect(() => {
    const fetchQuizResults = async () => {
      const token = localStorage.getItem("admin_token");

      if (!token) {
        alert("Token tidak ditemukan, silakan login ulang");
        navigate("/loginadmin");
        return;
      }

      try {
        const res = await axios.get(
          "http://127.0.0.1:5000/api/admin/quiz/results",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setQuizResults(res.data.data);
      } catch (err) {
        console.error(err);
        alert("Gagal memuat hasil kuis");
        localStorage.clear();
        navigate("/loginadmin");
      }
    };

    fetchQuizResults();
  }, [navigate]);

  // =============================
  // FILTER SEARCH
  // =============================
  const filteredResults = quizResults.filter(
    (item) =>
      item.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.user_id?.toString().includes(searchTerm) ||
      item.skor?.toString().includes(searchTerm)
  );

  return (
    <div className="container-admin">
      <Sidebar />

      <div className="content">

        <div className="user-section">
          <h3>Hasil Kuis Pengguna</h3>

          <div className="search-box">
            <input
              type="text"
              placeholder="Cari user ID, username, atau skor"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <table className="user-table">
            <thead>
              <tr>
                <th>No</th>
                <th>User ID</th>
                <th>Username</th>
                <th>Total Skor</th>
                <th>Kategori</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.user_id}</td>
                  <td>{item.username || "-"}</td>
                  <td>{item.total_skor}</td>
                  <td>{item.kategori}</td>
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

export default HasilKuisAdmin;
