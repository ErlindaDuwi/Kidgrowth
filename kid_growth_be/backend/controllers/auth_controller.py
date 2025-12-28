from flask import request, jsonify, current_app, url_for
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
from backend.extensions import db
from backend.models.user_model import User
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
import os
import json
import traceback


class AuthController:

    # ============================================================
    # REGISTER (WEB)
    # ============================================================
    def register(self):
        data = request.get_json(silent=True)
        if not data:
            try:
                data = json.loads(request.data)
            except:
                return jsonify({"success": False, "message": "Request tidak valid"}), 400

        username = data.get("username")
        nama_anak = data.get("nama_anak")
        tanggal_lahir_anak = data.get("tanggal_lahir_anak")
        email = data.get("email")
        password = data.get("password")

        if not all([username, nama_anak, tanggal_lahir_anak, email, password]):
            return jsonify({"success": False, "message": "Semua field harus diisi"}), 400

        if User.query.filter_by(email=email).first():
            return jsonify({"success": False, "message": "Email sudah terdaftar"}), 400

        if User.query.filter_by(username=username).first():
            return jsonify({"success": False, "message": "Username sudah dipakai"}), 400

        hashed_pw = generate_password_hash(password)
        new_user = User(
            username=username,
            nama_anak=nama_anak,
            tanggal_lahir_anak=tanggal_lahir_anak,
            email=email,
            password=hashed_pw
        )
        db.session.add(new_user)
        db.session.commit()

        return jsonify({"success": True, "message": "Registrasi berhasil"}), 201


    # ============================================================
    # REGISTER (MOBILE)
    # ============================================================
    def register_mobile(self):
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "message": "JSON tidak valid"}), 400

        username = data.get("username")
        nama_anak = data.get("nama_anak")
        tanggal_lahir_anak = data.get("tanggal_lahir_anak")
        email = data.get("email")
        password = data.get("password")

        if not all([username, nama_anak, tanggal_lahir_anak, email, password]):
            return jsonify({"success": False, "message": "Semua field harus diisi"}), 400

        if User.query.filter_by(email=email).first():
            return jsonify({"success": False, "message": "Email sudah terdaftar"}), 400

        if User.query.filter_by(username=username).first():
            return jsonify({"success": False, "message": "Username sudah dipakai"}), 400

        hashed_pw = generate_password_hash(password)
        new_user = User(
            username=username,
            nama_anak=nama_anak,
            tanggal_lahir_anak=tanggal_lahir_anak,
            email=email,
            password=hashed_pw
        )
        db.session.add(new_user)
        db.session.commit()

        return jsonify({"success": True, "message": "Registrasi mobile berhasil"}), 201


    # ============================================================
    # LOGIN (WEB)
    # ============================================================
    def login(self):
        data = request.get_json(silent=True)
        if not data:
            try:
                data = json.loads(request.data)
            except:
                return jsonify({"success": False, "message": "Data JSON tidak terbaca"}), 400

        username = data.get("username")
        password = data.get("password")
        if not username or not password:
            return jsonify({"success": False, "message": "Username dan password harus diisi"}), 400

        user = User.query.filter_by(username=username).first()
        if not user:
            return jsonify({"success": False, "message": "Username tidak ditemukan"}), 404

        if not check_password_hash(user.password, password):
            return jsonify({"success": False, "message": "Password salah"}), 401

        access_token = create_access_token(identity=user.id)
        return jsonify({
            "success": True,
            "message": "Login berhasil",
            "access_token": access_token,
            "user": {
                "id": user.id,
                "username": user.username,
                "nama_anak": user.nama_anak,
                "tanggal_lahir_anak": user.tanggal_lahir_anak,
                "email": user.email,
                "foto_profile": user.foto_profile
            }
        }), 200


    # ============================================================
    # LOGIN (MOBILE)
    # ============================================================
    def login_mobile(self):
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "message": "JSON tidak valid"}), 400

        username = data.get("username")
        password = data.get("password")
        if not username or not password:
            return jsonify({"success": False, "message": "Username & password wajib"}), 400

        user = User.query.filter_by(username=username).first()
        if not user:
            return jsonify({"success": False, "message": "Username tidak ditemukan"}), 404

        if not check_password_hash(user.password, password):
            return jsonify({"success": False, "message": "Password salah"}), 401

        access_token = create_access_token(identity=user.id)
        return jsonify({
            "success": True,
            "message": "Login mobile berhasil!",
            "access_token": access_token,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "nama_anak": user.nama_anak,
                "tanggal_lahir_anak": user.tanggal_lahir_anak,
                "foto_profile": user.foto_profile
            }
        }), 200


    # ============================================================
    # UPDATE PROFILE (WEB)
    # ============================================================
    def update_profile(self):
        try:
            user_id = request.form.get("id")
            user = User.query.get(user_id)
            if not user:
                return jsonify({"success": False, "message": "User tidak ditemukan"}), 404

            user.username = request.form.get("username", user.username)
            user.nama_anak = request.form.get("nama_anak", user.nama_anak)
            user.tanggal_lahir_anak = request.form.get("tanggal_lahir_anak", user.tanggal_lahir_anak)
            user.email = request.form.get("email", user.email)

            upload_folder = os.path.join(current_app.root_path, "static", "uploads")
            os.makedirs(upload_folder, exist_ok=True)

            if request.form.get("delete_foto_profile") == "true" and user.foto_profile:
                old_path = os.path.join(upload_folder, user.foto_profile)
                if os.path.exists(old_path):
                    os.remove(old_path)
                user.foto_profile = None

            if "foto_profile" in request.files:
                file = request.files["foto_profile"]
                if file.filename != "":
                    allowed_ext = ["jpg", "jpeg", "png", "webp"]
                    ext = file.filename.rsplit(".", 1)[-1].lower()
                    if ext not in allowed_ext:
                        return jsonify({"success": False, "message": "Format gambar tidak didukung"}), 400
                    if user.foto_profile:
                        old_path = os.path.join(upload_folder, user.foto_profile)
                        if os.path.exists(old_path):
                            os.remove(old_path)
                    filename = secure_filename(file.filename)
                    save_path = os.path.join(upload_folder, filename)
                    file.save(save_path)
                    user.foto_profile = filename

            db.session.commit()

            foto_url = None
            if user.foto_profile:
                foto_url = url_for("static", filename=f"uploads/{user.foto_profile}", _external=True)

            return jsonify({
                "success": True,
                "message": "Update profil berhasil",
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "nama_anak": user.nama_anak,
                    "tanggal_lahir_anak": user.tanggal_lahir_anak,
                    "email": user.email,
                    "foto_profile": user.foto_profile,
                    "foto_profile_url": foto_url
                }
            }), 200

        except Exception as e:
            traceback.print_exc()
            return jsonify({"success": False, "error": str(e)}), 500


    # ============================================================
    # DELETE FOTO PROFILE (WEB)
    # ============================================================
    def delete_photo(self, user_id):

        user = User.query.get(user_id)
        if not user:
            return jsonify({
                "success": False,
                "message": "User tidak ditemukan"
            }), 404

        upload_folder = os.path.join(
            current_app.root_path,
            "static",
            "uploads"
        )

        # Hapus file foto
        if user.foto_profile:
            file_path = os.path.join(upload_folder, user.foto_profile)
            if os.path.exists(file_path):
                os.remove(file_path)

        # Reset DB
        user.foto_profile = None
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Foto profil berhasil dihapus!",
            "user": {
                "id": user.id,
                "username": user.username,
                "nama_anak": user.nama_anak,
                "tanggal_lahir_anak": user.tanggal_lahir_anak,
                "email": user.email,
                "foto_profile": None,
                "foto_profile_url": None
            }
        }), 200

   # ============================================================
    # UPDATE PROFILE (MOBILE)
    # ============================================================
    def update_profile_mobile(self):
        try:
            data = request.get_json()

            if not data:
                return jsonify({"success": False, "message": "JSON tidak valid"}), 400

            user_id = data.get("user_id")
            field = data.get("field")
            value = data.get("value")

            if not user_id or not field or value is None:
                return jsonify({"success": False, "message": "Data tidak lengkap"}), 400

            user = User.query.get(user_id)
            if not user:
                return jsonify({"success": False, "message": "User tidak ditemukan"}), 404

            allowed_fields = ["username", "nama_anak", "tanggal_lahir_anak", "email"]
            if field not in allowed_fields:
                return jsonify({"success": False, "message": "Field tidak valid"}), 400

            setattr(user, field, value)
            db.session.commit()

            return jsonify({
                "success": True,
                "message": "Update profile berhasil",
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "nama_anak": user.nama_anak,
                    "tanggal_lahir_anak": user.tanggal_lahir_anak,
                    "email": user.email,
                    "foto_profile": user.foto_profile
                }
            }), 200

        except Exception as e:
            return jsonify({"success": False, "error": str(e)}), 500


    # ============================================================
    # UPLOAD FOTO (MOBILE)
    # ============================================================
    def upload_photo_mobile(self):
        try:
            user_id = request.form.get("user_id")
            photo = request.files.get("photo")

            if not user_id:
                return jsonify({"success": False, "message": "User ID tidak dikirim"}), 400

            if not photo:
                return jsonify({"success": False, "message": "File foto tidak dikirim"}), 400

            user = User.query.get(user_id)
            if not user:
                return jsonify({"success": False, "message": "User tidak ditemukan"}), 404

            upload_folder = os.path.join(current_app.root_path, "static", "uploads")
            os.makedirs(upload_folder, exist_ok=True)

            if user.foto_profile:
                old_path = os.path.join(upload_folder, user.foto_profile)
                if os.path.exists(old_path):
                    os.remove(old_path)

            filename = secure_filename(photo.filename)
            save_path = os.path.join(upload_folder, filename)
            photo.save(save_path)

            user.foto_profile = filename
            db.session.commit()

            image_url = url_for("static", filename=f"uploads/{filename}", _external=True)

            return jsonify({
                "success": True,
                "message": "Foto berhasil diupload!",
                "image_url": image_url
            }), 200

        except Exception as e:
            traceback.print_exc()
            return jsonify({"success": False, "error": str(e)}), 500


    # ============================================================
    # DELETE FOTO (MOBILE)
    # ============================================================
    def delete_photo_mobile(self):
        try:
            data = request.get_json(silent=True)

            if not data:
                return jsonify({"success": False, "message": "JSON tidak valid"}), 400

            user_id = data.get("user_id")

            if not user_id:
                return jsonify({"success": False, "message": "User ID tidak dikirim"}), 400

            user = User.query.get(user_id)
            if not user:
                return jsonify({"success": False, "message": "User tidak ditemukan"}), 404

            upload_folder = os.path.join(current_app.root_path, "static", "uploads")
            os.makedirs(upload_folder, exist_ok=True)

            if user.foto_profile:
                path = os.path.join(upload_folder, user.foto_profile)
                if os.path.exists(path):
                    os.remove(path)

            user.foto_profile = None
            db.session.commit()

            return jsonify({
                "success": True,
                "message": "Foto profil berhasil dihapus (mobile)",
                "user_id": user_id
            }), 200

        except Exception as e:
            traceback.print_exc()
            return jsonify({"success": False, "error": str(e)}), 500
