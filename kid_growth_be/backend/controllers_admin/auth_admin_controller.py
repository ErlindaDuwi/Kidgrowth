from flask import request, jsonify
from werkzeug.security import check_password_hash
from flask_jwt_extended import create_access_token
from backend.models.user_model import User


class AuthAdminController:

    def login(self):
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "Data tidak valid"
            }), 400

        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return jsonify({
                "success": False,
                "message": "Username dan password wajib diisi"
            }), 400

        admin = User.query.filter_by(username=username, role="admin").first()

        if not admin:
            return jsonify({
                "success": False,
                "message": "Admin tidak ditemukan"
            }), 404

        if not check_password_hash(admin.password, password):
            return jsonify({
                "success": False,
                "message": "Password salah"
            }), 401

        access_token = create_access_token(
            identity=str(admin.id),
            additional_claims={"role": admin.role}
        )

        return jsonify({
            "success": True,
            "message": "Login admin berhasil",
            "access_token": access_token,
            "admin": {
                "id": admin.id,
                "username": admin.username,
                "email": admin.email,
                "role": admin.role
            }
        }), 200
