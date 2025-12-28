import React, { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";
import "./css/artikel.css";

function Artikel() {
  const [search, setSearch] = useState("");
  const [artikels, setArtikels] = useState([]);

  // ==========================
  // 🔹 FORM TAMBAH ARTIKEL
  // ==========================
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    judul: "",
    penulis: "",
    tanggal: "",
    kategori: "",
    konten: "",
    link: ""
  });
  const [gambar, setGambar] = useState(null);

  // ==========================
  // 🔹 FETCH ARTIKEL
  // ==========================
  const fetchArticles = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/artikel");
      const result = await res.json();

      if (result.status && Array.isArray(result.data)) {
        setArtikels(result.data);
      } else {
        setArtikels([]);
      }
    } catch (error) {
      console.error("Gagal fetch artikel:", error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // ==========================
  // 🔹 HANDLE FORM
  // ==========================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });
    if (gambar) formData.append("gambar", gambar);

    try {
      await fetch("http://localhost:5000/api/admin/artikel", {
        method: "POST",
        body: formData
      });

      alert("Artikel berhasil ditambahkan");
      setShowForm(false);
      setForm({
        judul: "",
        penulis: "",
        tanggal: "",
        kategori: "",
        konten: "",
        link: ""
      });
      setGambar(null);
      fetchArticles();
    } catch (err) {
      console.error(err);
    }
  };

  // ==========================
  // 🔹 EDIT ARTIKEL
  // ==========================
  const [editingId, setEditingId] = useState(null);
  const [editJudul, setEditJudul] = useState("");
  const [editIsi, setEditIsi] = useState("");

  const handleEdit = (artikel) => {
    setEditingId(artikel.id);
    setEditJudul(artikel.judul);
    setEditIsi(artikel.konten);
  };

  const handleSaveEdit = async () => {
    try {
      await fetch(`http://localhost:5000/api/admin/artikel/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: editJudul,
          konten: editIsi
        })
      });

      alert("Artikel diperbarui");
      setEditingId(null);
      fetchArticles();
    } catch (err) {
      console.error(err);
    }
  };

  const handleHapus = async (id) => {
    if (!window.confirm("Yakin ingin menghapus artikel?")) return;

    try {
      await fetch(`http://localhost:5000/api/admin/artikel/${id}`, {
        method: "DELETE"
      });

      alert("Artikel dihapus");
      fetchArticles();
    } catch (err) {
      console.error(err);
    }
  };

  // ==========================
  // 🔹 FILTER SEARCH
  // ==========================
  const filteredArtikels = artikels.filter((a) =>
    a.judul.toLowerCase().includes(search.toLowerCase())
  );

  // ==========================
  // 🔹 UI
  // ==========================
  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <div className="header">
          <h2>Manajemen Artikel</h2>
          <button
            className="upload-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Tutup Form" : "Tambah Artikel"}
          </button>
        </div>

        {/* FORM TAMBAH ARTIKEL */}
        {showForm && (
          <form className="artikel-form" onSubmit={handleSubmit}>
            <input name="judul" placeholder="Judul" onChange={handleChange} />
            <input name="penulis" placeholder="Penulis" onChange={handleChange} />
            <input type="date" name="tanggal" onChange={handleChange} />
            <input name="kategori" placeholder="Kategori" onChange={handleChange} />
            <textarea name="konten" placeholder="Konten" onChange={handleChange} />
            <input name="link" placeholder="Link" onChange={handleChange} />
            <input type="file" onChange={(e) => setGambar(e.target.files[0])} />
            <button type="submit" className="btn-simpan">
              Simpan Artikel
            </button>
          </form>
        )}

        <div className="search-bar">
          <input
            type="text"
            placeholder="Cari artikel"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredArtikels.length === 0 ? (
          <p>Tidak ada artikel.</p>
        ) : (
          filteredArtikels.map((artikel) => (
            <div className="artikel-card" key={artikel.id}>
              {editingId === artikel.id ? (
                <>
                  <input
                    value={editJudul}
                    onChange={(e) => setEditJudul(e.target.value)}
                  />
                  <textarea
                    value={editIsi}
                    onChange={(e) => setEditIsi(e.target.value)}
                  />
                  <button
                    className="btn-simpan"
                    onClick={handleSaveEdit}
                  >
                    Simpan
                  </button>
                  <button
                    className="btn-batal"
                    onClick={() => setEditingId(null)}
                  >
                    Batal
                  </button>
                </>
              ) : (
                <>
                  <h4>{artikel.judul}</h4>
                  <p>
                    {artikel.tanggal} | {artikel.kategori}
                  </p>

                  {artikel.gambar && (
                    <img src={artikel.gambar} alt="" width="150" />
                  )}

                  <p>{artikel.konten}</p>

                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(artikel)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-hapus"
                    onClick={() => handleHapus(artikel.id)}
                  >
                    Hapus
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Artikel;
