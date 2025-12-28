from flask import url_for
from backend.extensions import db

class Artikel(db.Model):
    __tablename__ = "artikel"

    id = db.Column(db.Integer, primary_key=True)
    judul = db.Column(db.String(255), nullable=False)
    penulis = db.Column(db.String(100), nullable=False)
    tanggal = db.Column(db.String(50), nullable=False)
    kategori = db.Column(db.String(100), nullable=False)
    konten = db.Column(db.Text, nullable=False)
    gambar = db.Column(db.String(255), nullable=True)
    link = db.Column(db.String(500), nullable=True)

    def to_dict(self):
        return {
            "id": self.id,
            "judul": self.judul,
            "penulis": self.penulis,
            "tanggal": self.tanggal,
            "kategori": self.kategori,
            "konten": self.konten,
            "gambar": url_for("static", filename=f"uploads/{self.gambar}", _external=True) if self.gambar else None,
            "link": self.link
        }
