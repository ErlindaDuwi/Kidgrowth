from flask import request, jsonify
from backend.extensions import db
from backend.models.aktivitas_model import Aktivitas
from werkzeug.utils import secure_filename
from datetime import datetime
import os

UPLOAD_FOLDER = os.path.join("static", "uploads")

class AktivitasAdminController:

    @staticmethod
    def get_all():
        aktivitas = Aktivitas.query.order_by(Aktivitas.id.desc()).all()

        return jsonify({
            "status": True,
            "data": [a.to_dict() for a in aktivitas]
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

        aktivitas = Aktivitas(
            judul=data.get("judul"),
            deskripsi=data.get("deskripsi"),
            tanggal=data.get("tanggal") or datetime.now().strftime("%Y-%m-%d"),
            kategori=data.get("kategori"),
            gambar=filename
        )

        db.session.add(aktivitas)
        db.session.commit()

        return jsonify({
            "status": True,
            "message": "Aktivitas berhasil ditambahkan"
        }), 201

    @staticmethod
    def update(id):
        aktivitas = Aktivitas.query.get_or_404(id)
        data = request.json

        aktivitas.judul = data.get("judul", aktivitas.judul)
        aktivitas.deskripsi = data.get("deskripsi", aktivitas.deskripsi)
        aktivitas.tanggal = data.get("tanggal", aktivitas.tanggal)
        aktivitas.kategori = data.get("kategori", aktivitas.kategori)

        db.session.commit()

        return jsonify({
            "status": True,
            "message": "Aktivitas berhasil diperbarui"
        }), 200

    @staticmethod
    def delete(id):
        aktivitas = Aktivitas.query.get_or_404(id)

        db.session.delete(aktivitas)
        db.session.commit()

        return jsonify({
            "status": True,
            "message": "Aktivitas berhasil dihapus"
        }), 200
