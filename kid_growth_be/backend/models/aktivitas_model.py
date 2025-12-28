from flask import url_for
from backend.extensions import db

class Aktivitas(db.Model):
    __tablename__ = "aktivitas"

    id = db.Column(db.Integer, primary_key=True)
    judul = db.Column(db.String(255), nullable=False)
    deskripsi = db.Column(db.Text, nullable=False)
    tanggal = db.Column(db.String(50), nullable=False)
    kategori = db.Column(db.String(100), nullable=False)
    gambar = db.Column(db.String(255), nullable=True)

    def to_dict(self):
        return {
            "id": self.id,
            "judul": self.judul,
            "deskripsi": self.deskripsi,
            "tanggal": self.tanggal,
            "kategori": self.kategori,
            "gambar": url_for(
                "static",
                filename=f"uploads/{self.gambar}",
                _external=True
            ) if self.gambar else None
        }
