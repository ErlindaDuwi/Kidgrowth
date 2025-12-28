from flask import request, jsonify
from backend.extensions import db
from backend.models.artikel_model import Artikel
from werkzeug.utils import secure_filename
from datetime import datetime
import os

UPLOAD_FOLDER = "backend/static/uploads"

class ArtikelAdminController:

    @staticmethod
    def get_all():
        artikel = Artikel.query.order_by(Artikel.id.desc()).all()

        return jsonify({
            "status": True,
            "data": [a.to_dict() for a in artikel]
        }), 200

    @staticmethod
    def create():
        data = request.form

        gambar_file = request.files.get("gambar")
        filename = None

        if gambar_file:
            filename = secure_filename(gambar_file.filename)
            os.makedirs(UPLOAD_FOLDER, exist_ok=True)
            gambar_file.save(os.path.join(UPLOAD_FOLDER, filename))

        artikel = Artikel(
            judul=data.get("judul"),
            penulis=data.get("penulis"),
            tanggal=data.get("tanggal") or datetime.now().strftime("%Y-%m-%d"),
            kategori=data.get("kategori"),
            konten=data.get("konten"),
            gambar=filename,
            link=data.get("link")
        )

        db.session.add(artikel)
        db.session.commit()

        return jsonify({
            "status": True,
            "message": "Artikel berhasil ditambahkan"
        }), 201

    
    @staticmethod
    def update(id):
        artikel = Artikel.query.get_or_404(id)
        data = request.json

        artikel.judul = data.get("judul", artikel.judul)
        artikel.konten = data.get("konten", artikel.konten)

        db.session.commit()

        return jsonify({
            "status": True,
            "message": "Artikel berhasil diperbarui"
        }), 200

    @staticmethod
    def delete(id):
        artikel = Artikel.query.get_or_404(id)

        db.session.delete(artikel)
        db.session.commit()

        return jsonify({
            "status": True,
            "message": "Artikel berhasil dihapus"
        }), 200
