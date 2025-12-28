import React, { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";
import "./css/artikel.css";

function Aktivitas() {
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    judul: "",
    deskripsi: "",
    tanggal: "",
    kategori: ""
  });
  const [gambar, setGambar] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editJudul, setEditJudul] = useState("");
  const [editDeskripsi, setEditDeskripsi] = useState("");

  // ================= FETCH =================
  const fetchAktivitas = async () => {
    const res = await fetch("http://localhost:5000/api/admin/aktivitas");
    const json = await res.json();
    setData(json.data || []);
  };

  useEffect(() => {
    fetchAktivitas();
  }, []);

  // ================= FORM =================
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k]));
    if (gambar) fd.append("gambar", gambar);

    await fetch("http://localhost:5000/api/admin/aktivitas", {
      method: "POST",
      body: fd
    });

    setShowForm(false);
    setForm({ judul: "", deskripsi: "", tanggal: "", kategori: "" });
    setGambar(null);
    fetchAktivitas();
  };

  // ================= EDIT =================
  const handleEdit = (a) => {
    setEditingId(a.id);
    setEditJudul(a.judul);
    setEditDeskripsi(a.deskripsi);
  };

  const handleSave = async () => {
    await fetch(`http://localhost:5000/api/admin/aktivitas/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        judul: editJudul,
        deskripsi: editDeskripsi
      })
    });
    setEditingId(null);
    fetchAktivitas();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus aktivitas?")) return;
    await fetch(`http://localhost:5000/api/admin/aktivitas/${id}`, {
      method: "DELETE"
    });
    fetchAktivitas();
  };

  const filtered = data.filter((d) =>
    d.judul.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        {/* ===== HEADER ===== */}
        <div className="header">
          <h2>Manajemen Aktivitas</h2>
          <button className="upload-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Tutup Form" : "Tambah Aktivitas"}
          </button>
        </div>

        {/* ===== FORM TAMBAH ===== */}
        {showForm && (
          <div className="edit-card">
            <h2>Tambah Aktivitas</h2>
            <form onSubmit={handleSubmit}>
              <label>Judul</label>
              <input name="judul" onChange={handleChange} />

              <label>Deskripsi</label>
              <textarea name="deskripsi" onChange={handleChange} />

              <label>Tanggal</label>
              <input type="date" name="tanggal" onChange={handleChange} />

              <label>Kategori</label>
              <input name="kategori" onChange={handleChange} />

              <label>Gambar</label>
              <input type="file" onChange={(e) => setGambar(e.target.files[0])} />

              <div className="button-group">
                <button className="btn-simpan">Simpan</button>
                <button
                  type="button"
                  className="btn-batal"
                  onClick={() => setShowForm(false)}
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ===== SEARCH ===== */}
        <div className="search-bar">
          <input
            placeholder="Cari aktivitas"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* ===== CARD ===== */}
        {filtered.map((a) => (
          <div className="artikel-card" key={a.id}>
            {editingId === a.id ? (
              <>
                <input
                  value={editJudul}
                  onChange={(e) => setEditJudul(e.target.value)}
                />
                <textarea
                  value={editDeskripsi}
                  onChange={(e) => setEditDeskripsi(e.target.value)}
                />

                <div className="artikel-buttons">
                  <button className="btn-simpan" onClick={handleSave}>
                    Simpan
                  </button>
                  <button
                    className="btn-batal"
                    onClick={() => setEditingId(null)}
                  >
                    Batal
                  </button>
                </div>
              </>
            ) : (
              <>
                <h4>{a.judul}</h4>
                <div className="tanggal">
                  {a.tanggal} | {a.kategori}
                </div>

            {a.gambar && (
                <img
                    src={a.gambar}
                    alt="gambar aktivitas"
                    width="180"
                    style={{ marginTop: "15px", borderRadius: "8px" }}
                />
                )}

                <p>{a.deskripsi}</p>

                <div className="artikel-buttons">
                  <button className="btn-edit" onClick={() => handleEdit(a)}>
                    Edit
                  </button>
                  <button
                    className="btn-hapus"
                    onClick={() => handleDelete(a.id)}
                  >
                    Hapus
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Aktivitas;
