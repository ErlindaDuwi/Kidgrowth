import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "./css/daftaradmin.css";

function Daftaradmin() {
  const [admins, setAdmins] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // 🔥 INLINE EDIT
  const [editAdminId, setEditAdminId] = useState(null);
  const [editForm, setEditForm] = useState({
    username: "",
    email: "",
    role: "admin",
  });

  // 🔥 TAMBAH ADMIN
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAdmin, setNewAdmin] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // =============================
  // AMBIL DATA ADMIN
  // =============================
  useEffect(() => {
    const fetchAdmins = async () => {
      const token = localStorage.getItem("admin_token");

      if (!token) {
        alert("Silakan login ulang");
        navigate("/loginadmin");
        return;
      }

      try {
        const res = await axios.get(
          "http://127.0.0.1:5000/api/admin/admins",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAdmins(res.data.admins);
      } catch (err) {
        alert("Gagal memuat data admin");
        localStorage.clear();
        navigate("/loginadmin");
      }
    };

    fetchAdmins();
  }, [navigate]);

  // =============================
  // FILTER SEARCH
  // =============================
  const filteredAdmins = admins.filter(
    (admin) =>
      admin.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.id.toString().includes(searchTerm)
  );

  // =============================
  // EDIT INLINE
  // =============================
  const handleEdit = (admin) => {
    setEditAdminId(admin.id);
    setEditForm({
      username: admin.username,
      email: admin.email,
      role: admin.role,
    });
  };

  const handleSave = async (id) => {
    const token = localStorage.getItem("admin_token");

    try {
      await axios.put(
        `http://127.0.0.1:5000/api/admin/admins/${id}`,
        editForm,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAdmins(
        admins.map((admin) =>
          admin.id === id ? { ...admin, ...editForm } : admin
        )
      );

      setEditAdminId(null);
      alert("Admin berhasil diperbarui");
    } catch (err) {
      alert("Gagal menyimpan perubahan");
    }
  };

  const handleCancel = () => {
    setEditAdminId(null);
  };

  // =============================
  // HAPUS ADMIN
  // =============================
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus admin ini?")) return;

    const token = localStorage.getItem("admin_token");

    try {
      await axios.delete(
        `http://127.0.0.1:5000/api/admin/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAdmins(admins.filter((admin) => admin.id !== id));
      alert("Admin berhasil dihapus");
    } catch (err) {
      alert("Gagal menghapus admin");
    }
  };

  // =============================
  // TAMBAH ADMIN
  // =============================
  const handleAddAdmin = async () => {
    const token = localStorage.getItem("admin_token");

    if (!newAdmin.username || !newAdmin.email || !newAdmin.password) {
      alert("Semua field wajib diisi");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:5000/api/admin/admins",
        newAdmin,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Admin berhasil ditambahkan");

      setShowAddForm(false);
      setNewAdmin({ username: "", email: "", password: "" });

      // refresh data
      window.location.reload();
    } catch (err) {
      alert("Gagal menambahkan admin");
    }
  };

  return (
    <div className="container-admin">
      <Sidebar />

      <div className="content">
        <h2 className="welcome">Daftar Admin</h2>

        <div className="user-section">
          {/* 🔥 TOMBOL TAMBAH ADMIN */}
          <button
            className="edit-btn"
            style={{ marginBottom: "10px" }}
            onClick={() => setShowAddForm(!showAddForm)}
          >
            + Tambah Admin
          </button>

          {/* 🔥 FORM TAMBAH ADMIN */}
          {showAddForm && (
            <div className="add-admin-form">
              <input
                type="text"
                placeholder="Username"
                value={newAdmin.username}
                onChange={(e) =>
                  setNewAdmin({ ...newAdmin, username: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email"
                value={newAdmin.email}
                onChange={(e) =>
                  setNewAdmin({ ...newAdmin, email: e.target.value })
                }
              />

              <input
                type="password"
                placeholder="Password"
                value={newAdmin.password}
                onChange={(e) =>
                  setNewAdmin({ ...newAdmin, password: e.target.value })
                }
              />

              <button className="edit-btn" onClick={handleAddAdmin}>
                Simpan
              </button>
              <button
                className="delete-btn"
                onClick={() => setShowAddForm(false)}
              >
                Batal
              </button>
            </div>
          )}

          {/* SEARCH */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari ID, username, atau email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* TABLE */}
          <table className="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredAdmins.map((admin) => (
                <tr key={admin.id}>
                  <td>{admin.id}</td>

                  <td>
                    {editAdminId === admin.id ? (
                      <input
                        value={editForm.username}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            username: e.target.value,
                          })
                        }
                      />
                    ) : (
                      admin.username
                    )}
                  </td>

                  <td>
                    {editAdminId === admin.id ? (
                      <input
                        value={editForm.email}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            email: e.target.value,
                          })
                        }
                      />
                    ) : (
                      admin.email
                    )}
                  </td>

                  <td>{admin.role}</td>

                  <td>
                    {editAdminId === admin.id ? (
                      <>
                        <button
                          className="edit-btn"
                          onClick={() => handleSave(admin.id)}
                        >
                          Simpan
                        </button>
                        <button
                          className="delete-btn"
                          onClick={handleCancel}
                        >
                          Batal
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(admin)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(admin.id)}
                        >
                          Hapus
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredAdmins.length === 0 && (
            <p style={{ marginTop: "10px" }}>Data admin tidak ditemukan</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Daftaradmin;
