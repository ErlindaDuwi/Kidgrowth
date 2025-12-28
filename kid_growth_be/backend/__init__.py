import os
from flask import Flask, send_from_directory
from flask_cors import CORS
from backend.extensions import db
from flask_jwt_extended import JWTManager
from datetime import timedelta

def create_app():
    app = Flask(__name__)
    
    # ================== CONFIG ==================
    app.config.from_object("config.Config")

    # ================== JWT CONFIG ==================
    # Pastikan Config punya SECRET_KEY / JWT_SECRET_KEY
    app.config["JWT_SECRET_KEY"] = app.config.get(
        "JWT_SECRET_KEY", "jwt-secret-key-ganti-ini"
    )
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(days=7)

    jwt = JWTManager(app)

    # ================== CORS ==================
    CORS(
        app,
        resources={r"/api/*": {"origins": "*"}},
        supports_credentials=True
    )

    # ================== DATABASE ==================
    db.init_app(app)

    # ======================= ROUTES =======================

    # Kuisioner (WEBSITE & MOBILE DALAM 1 FILE)
    from backend.routes.questionnaire_routes import questionnaire_bp
    app.register_blueprint(questionnaire_bp,url_prefix="/api/questionnaire")

    # Auth (LOGIN & REGISTER JWT)
    from backend.routes.auth_routes import auth_routes
    app.register_blueprint(auth_routes, url_prefix="/api/auth")

    # Artikel (WEB)
    from backend.routes.artikel_routes import artikel_bp
    app.register_blueprint(artikel_bp, url_prefix="/api/artikel")

    # 4. Cek Tumbuh Kembang
    from backend.routes.cektumbuh_routes import cektumbuh_bp
    app.register_blueprint(cektumbuh_bp, url_prefix="/api/cektumbuh")

    # 5. AKTIVITAS (TAMBAHAN PENTING DISINI)
    from backend.routes.aktivitas_routes import aktivitas_routes
    app.register_blueprint(aktivitas_routes, url_prefix="/api/aktivitas")

    # ================== TAMBAHAN (MOBILE) ==================

    # Artikel (MOBILE)
    from backend.routes.artikel_routes import artikel_mobile_bp
    app.register_blueprint(artikel_mobile_bp)

    # ================= ADMIN AUTH ROUTES =================
    from backend.routes_admin.auth_admin_routes import authadmin_routes
    app.register_blueprint(authadmin_routes,url_prefix="/api/admin")

    # ================= ADMIN USER ROUTES =================
    from backend.routes_admin.admin_user_routes import admin_user_routes
    app.register_blueprint(admin_user_routes,url_prefix="/api/admin")

    # artikel admin
    from backend.routes_admin.artikel_admin_routes import artikel_admin_routes
    app.register_blueprint(artikel_admin_routes, url_prefix="/api")

    #kuis admin
    from backend.routes_admin.admin_quiz_routes import admin_quiz_bp
    app.register_blueprint(admin_quiz_bp, url_prefix="/api/admin")

    # hasil cek tumbuh kembang admin
    from backend.routes_admin.admin_cektumbuh_routes import admin_cektumbuh_bp
    app.register_blueprint(admin_cektumbuh_bp, url_prefix="/api/admin")

    # aktivitas admin
    from backend.routes_admin.aktivitas_admin_routes import aktivitas_admin_bp
    app.register_blueprint(aktivitas_admin_bp, url_prefix="/api")

    # =================== UPLOAD FOLDER =====================

    app.config["UPLOAD_FOLDER"] = os.path.join("static", "uploads")
    app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024

    if not os.path.exists(app.config["UPLOAD_FOLDER"]):
        os.makedirs(app.config["UPLOAD_FOLDER"])

    @app.route("/uploads/<filename>")
    def uploaded_file(filename):
        return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

    return app
