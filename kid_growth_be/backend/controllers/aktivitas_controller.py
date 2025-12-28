from flask import request, jsonify
from backend.extensions import db
from backend.models.aktivitas_model import Aktivitas
from werkzeug.utils import secure_filename
from datetime import datetime
import os

UPLOAD_FOLDER = "backend/static/uploads"


class AktivitasController:

    # =============================
    # GET SEMUA AKTIVITAS
    # =============================
    def get_all_aktivitas(self):
        aktivitas = Aktivitas.query.all()
        return jsonify([item.to_dict() for item in aktivitas]), 200

    # =============================
    # GET DETAIL AKTIVITAS
    # =============================
    def get_aktivitas_by_id(self, id):
        aktivitas = Aktivitas.query.get_or_404(id)
        return jsonify(aktivitas.to_dict()), 200

    # =============================
    # TAMBAH AKTIVITAS
    # =============================
    def create_aktivitas(self):
        judul = request.form.get("judul")
        deskripsi = request.form.get("deskripsi")
        kategori = request.form.get("kategori")

        if not judul or not deskripsi or not kategori:
            return jsonify({
                "message": "Judul, deskripsi, dan kategori wajib diisi"
            }), 400

        tanggal = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        file = request.files.get("gambar")
        filename = None

        if file:
            filename = secure_filename(file.filename)
            os.makedirs(UPLOAD_FOLDER, exist_ok=True)
            file.save(os.path.join(UPLOAD_FOLDER, filename))

        aktivitas = Aktivitas(
            judul=judul,
            deskripsi=deskripsi,
            kategori=kategori,
            tanggal=tanggal,
            gambar=filename
        )

        db.session.add(aktivitas)
        db.session.commit()

        return jsonify({
            "message": "Aktivitas berhasil ditambahkan",
            "data": aktivitas.to_dict()
        }), 201

    # =============================
    # HAPUS AKTIVITAS
    # =============================
    def delete_aktivitas(self, id):
        aktivitas = Aktivitas.query.get_or_404(id)

        if aktivitas.gambar:
            path = os.path.join(UPLOAD_FOLDER, aktivitas.gambar)
            if os.path.exists(path):
                os.remove(path)

        db.session.delete(aktivitas)
        db.session.commit()

        return jsonify({
            "message": "Aktivitas berhasil dihapus"
        }), 200
