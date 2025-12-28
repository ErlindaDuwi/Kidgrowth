import React, { useState, useEffect } from "react";
import "./css/profile.css";
import Navbar from "../components/navbar";
import axios from "axios";

function ProfileAnak() {
  const BASE_URL = "http://127.0.0.1:5000";
  const user = JSON.parse(localStorage.getItem("user"));

  const [isEditing, setIsEditing] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fotoFile, setFotoFile] = useState(null);

  const [dataAnak, setDataAnak] = useState({
    nama: "",
    tanggalLahir: "",
    email: "",
    username: "",
    foto_profile_url: null,
  });

  // LOAD DATA DARI LOCALSTORAGE
  useEffect(() => {
    if (user) {
      setDataAnak({
        nama: user.nama_anak || "",
        tanggalLahir: user.tanggal_lahir_anak || "",
        email: user.email || "",
        username: user.username || "",
        foto_profile_url: user.foto_profile_url || null,
      });
    }
  }, []);

  // HANDLE INPUT TEXT
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataAnak({ ...dataAnak, [name]: value });
  };

  // HANDLE PILIH FOTO
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFotoFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // 🔴 HAPUS FOTO PROFIL
  const handleDeletePhoto = async () => {
    if (!window.confirm("Yakin ingin menghapus foto profil?")) return;

    try {
      const res = await axios.delete(
        `${BASE_URL}/api/auth/delete_photo/${user.id}`
      );

      if (res.data.success) {
        const updatedUser = {
          ...user,
          foto_profile: null,
          foto_profile_url: null,
        };

        localStorage.setItem("user", JSON.stringify(updatedUser));
        window.dispatchEvent(new Event("userUpdated"));

        setPreview(null);
        setFotoFile(null);
        setDataAnak({ ...dataAnak, foto_profile_url: null });

        alert("Foto profil berhasil dihapus!");
      }
    } catch (error) {
      console.error("ERROR DELETE PHOTO:", error.response || error);
      alert("Gagal menghapus foto profil!");
    }
  };

  // SIMPAN PERUBAHAN PROFIL
  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("id", user.id);
      formData.append("username", dataAnak.username);
      formData.append("nama_anak", dataAnak.nama);
      formData.append("tanggal_lahir_anak", dataAnak.tanggalLahir);
      formData.append("email", dataAnak.email);

      if (fotoFile) {
        formData.append("foto_profile", fotoFile);
      }

      const res = await axios.put(
        `${BASE_URL}/api/auth/update_profile`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        window.dispatchEvent(new Event("userUpdated"));
      }

      alert("Profil berhasil diperbarui!");
      setIsEditing(false);
      

    } catch (error) {
      console.error("ERROR UPDATE PROFILE:", error);
      alert("Gagal menyimpan profil!");
    }
  };

  return (
    <>
      <Navbar />

      <div className="child-profile-container">
        <h2 className="child-title">Profil & Data Anak</h2>

        <div className="child-profile-box">
          {/* FOTO PROFIL */}
          <div className="child-photo">
            <div className="child-photo-circle">
              <img
                src={
                  preview ||
                  dataAnak.foto_profile_url ||
                  "/assets/profile1.png"
                }
                alt="profile"
                className="child-photo-img"
              />
            </div>

            {isEditing && (
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            )}
          </div>

          {/* INFO */}
          <div className="child-info">
            <table>
              <tbody>
                <tr>
                  <td>Nama Anak</td>
                  <td>
                    {isEditing ? (
                      <input
                        type="text"
                        name="nama"
                        value={dataAnak.nama}
                        onChange={handleChange}
                      />
                    ) : (
                      dataAnak.nama
                    )}
                  </td>
                </tr>

                <tr>
                  <td>Tanggal Lahir</td>
                  <td>
                    {isEditing ? (
                      <input
                        type="date"
                        name="tanggalLahir"
                        value={dataAnak.tanggalLahir}
                        onChange={handleChange}
                      />
                    ) : (
                      dataAnak.tanggalLahir
                    )}
                  </td>
                </tr>

                <tr>
                  <td>Username</td>
                  <td>
                    {isEditing ? (
                      <input
                        type="text"
                        name="username"
                        value={dataAnak.username}
                        onChange={handleChange}
                      />
                    ) : (
                      dataAnak.username
                    )}
                  </td>
                </tr>

                <tr>
                  <td>Email</td>
                  <td>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={dataAnak.email}
                        onChange={handleChange}
                      />
                    ) : (
                      dataAnak.email
                    )}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* BUTTON ACTION */}
            <div className="edit-buttons">
              {!isEditing ? (
                <button
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profil
                </button>
              ) : (
                <button
                  className="save-btn"
                  onClick={handleSave}
                >
                  Simpan Perubahan
                </button>
              )}

              {/* 🔴 BUTTON HAPUS FOTO (SELALU TERLIHAT JIKA ADA FOTO) */}
              {(dataAnak.foto_profile_url || preview) && (
                <button
                  className="delete-photo-btn"
                  onClick={handleDeletePhoto}
                >
                  Hapus Foto
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileAnak;
