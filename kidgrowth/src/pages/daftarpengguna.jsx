import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "./css/daftarpengguna.css";

function DaftarPengguna() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // 🔥 STATE EDIT INLINE
  const [editUserId, setEditUserId] = useState(null);
  const [editForm, setEditForm] = useState({
    username: "",
    email: "",
  });

  const navigate = useNavigate();

  // =============================
  // AMBIL DATA USER (ROLE USER)
  // =============================
  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("admin_token");

      if (!token) {
        alert("Token tidak ditemukan, silakan login ulang");
        navigate("/loginadmin");
        return;
      }

      try {
        const res = await axios.get(
          "http://127.0.0.1:5000/api/admin/users",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUsers(res.data.users);
      } catch (err) {
        console.error(err);
        alert("Gagal memuat data user");
        localStorage.clear();
        navigate("/loginadmin");
      }
    };

    fetchUsers();
  }, [navigate]);

  // =============================
  // FILTER SEARCH
  // =============================
  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toString().includes(searchTerm)
  );

  // =============================
  // EDIT INLINE
  // =============================
  const handleEdit = (user) => {
    setEditUserId(user.id);
    setEditForm({
      username: user.username,
      email: user.email,
    });
  };

  // =============================
  // SIMPAN EDIT
  // =============================
  const handleSave = async (id) => {
    const token = localStorage.getItem("admin_token");

    try {
      await axios.put(
        `http://127.0.0.1:5000/api/admin/users/${id}`,
        editForm,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(
        users.map((user) =>
          user.id === id ? { ...user, ...editForm } : user
        )
      );

      setEditUserId(null);
      alert("Data berhasil diperbarui");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan perubahan");
    }
  };

  // =============================
  // BATAL EDIT
  // =============================
  const handleCancel = () => {
    setEditUserId(null);
  };

  // =============================
  // HAPUS USER
  // =============================
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus user ini?")) return;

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

      setUsers(users.filter((user) => user.id !== id));
      alert("User berhasil dihapus");
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus user");
    }
  };

  return (
    <div className="container-admin">
      <Sidebar />

      <div className="content">
        <h2 className="welcome">Selamat Datang, Admin</h2>

        <div className="user-section">
          <h3>Daftar Pengguna</h3>

          <div className="search-box">
            <input
              type="text"
              placeholder="Cari ID, username, atau email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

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
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>

                  <td>
                    {editUserId === user.id ? (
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
                      user.username
                    )}
                  </td>

                  <td>
                    {editUserId === user.id ? (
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
                      user.email
                    )}
                  </td>

                  {/* ROLE TIDAK BISA DIUBAH */}
                  <td>{user.role}</td>

                  <td>
                    {editUserId === user.id ? (
                      <>
                        <button
                          className="edit-btn"
                          onClick={() => handleSave(user.id)}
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
                          onClick={() => handleEdit(user)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(user.id)}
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

          {filteredUsers.length === 0 && (
            <p style={{ marginTop: "10px" }}>Data tidak ditemukan</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default DaftarPengguna;
