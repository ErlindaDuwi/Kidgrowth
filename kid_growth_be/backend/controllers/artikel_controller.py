import os
import traceback
from flask import jsonify, request, current_app
from werkzeug.utils import secure_filename
from backend.extensions import db
from backend.models.artikel_model import Artikel


class ArtikelController:

    # ===============================
    # GET ALL ARTIKEL
    # ===============================
    def get_all_articles(self):
        data = Artikel.query.all()
        result = [item.to_dict() for item in data]
        return jsonify(result), 200

    # ===============================
    # GET DETAIL ARTIKEL
    # ===============================
    def get_article_detail(self, artikel_id):
        artikel = Artikel.query.get(artikel_id)
        if not artikel:
            return jsonify({"message": "Artikel tidak ditemukan"}), 404

        return jsonify(artikel.to_dict()), 200

    # ===============================
    # CREATE ARTIKEL (UPLOAD GAMBAR)
    # ===============================
    def create_article(self):
        try:
            judul = request.form.get("judul")
            penulis = request.form.get("penulis")
            tanggal = request.form.get("tanggal")
            kategori = request.form.get("kategori")
            konten = request.form.get("konten")
            link = request.form.get("link")  

            gambar_file = request.files.get("gambar")
            gambar_filename = None

            if gambar_file:

                # ========== FIX TERPENTING ==========
                upload_folder = os.path.join(current_app.root_path, "static", "uploads")
                os.makedirs(upload_folder, exist_ok=True)

                gambar_filename = secure_filename(gambar_file.filename)
                gambar_path = os.path.join(upload_folder, gambar_filename)
                gambar_file.save(gambar_path)

            artikel = Artikel(
                judul=judul,
                penulis=penulis,
                tanggal=tanggal,
                kategori=kategori,
                konten=konten,
                gambar=gambar_filename,
                link=link
            )

            db.session.add(artikel)
            db.session.commit()

            return jsonify({"message": "Artikel berhasil ditambahkan"}), 201

        except Exception as e:
            traceback.print_exc()
            return jsonify({"error": str(e)}), 500

    # ===============================
    # DELETE ARTIKEL
    # ===============================
    def delete_article(self, artikel_id):
        artikel = Artikel.query.get(artikel_id)
        if not artikel:
            return jsonify({"message": "Artikel tidak ditemukan"}), 404

        db.session.delete(artikel)
        db.session.commit()

        return jsonify({"message": "Artikel berhasil dihapus"}), 200
