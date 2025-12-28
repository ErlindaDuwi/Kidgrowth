from flask_jwt_extended import jwt_required
from flask import request, jsonify
from werkzeug.security import generate_password_hash
from backend.database import get_db_connection

class AdminUserController:

    # =============================
    # GET ALL USERS (ROLE USER)
    # =============================
    @jwt_required()
    def get_all_users(self):
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT id, username, email, role
            FROM user
            WHERE role = 'user'
        """)
        users = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify({"users": users}), 200

    # =============================
    # UPDATE USER
    # =============================
    @jwt_required()
    def update_user(self, user_id):
        data = request.get_json()
        username = data.get("username")
        email = data.get("email")

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            UPDATE user
            SET username=%s, email=%s
            WHERE id=%s AND role='user'
        """, (username, email, user_id))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "User updated"}), 200

    # =============================
    # DELETE USER
    # =============================
    @jwt_required()
    def delete_user(self, user_id):
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            DELETE FROM user
            WHERE id=%s AND role='user'
        """, (user_id,))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "User deleted"}), 200

    # =============================
    # GET ALL ADMINS
    # =============================
    @jwt_required()
    def get_all_admins(self):
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT id, username, email, role
            FROM user
            WHERE role = 'admin'
        """)
        admins = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify({"admins": admins}), 200

    # =============================
    # UPDATE ADMIN
    # =============================
    @jwt_required()
    def update_admin(self, admin_id):
        data = request.get_json()
        username = data.get("username")
        email = data.get("email")

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            UPDATE user
            SET username=%s, email=%s
            WHERE id=%s AND role='admin'
        """, (username, email, admin_id))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "Admin updated"}), 200

    # =============================
    # DELETE ADMIN
    # =============================
    @jwt_required()
    def delete_admin(self, admin_id):
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            DELETE FROM user
            WHERE id=%s AND role='admin'
        """, (admin_id,))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "Admin deleted"}), 200

    # =============================
    # CREATE ADMIN
    # =============================
    @jwt_required()
    def create_admin(self):
        data = request.get_json()
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")

        if not username or not email or not password:
            return jsonify({"message": "Data tidak lengkap"}), 400

        hashed_password = generate_password_hash(password)

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO user (username, email, password, role)
            VALUES (%s, %s, %s, 'admin')
        """, (username, email, hashed_password))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "Admin berhasil ditambahkan"}), 201
