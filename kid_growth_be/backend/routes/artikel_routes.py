from flask import Blueprint, request, jsonify
from backend.extensions import db
from backend.models.artikel_model import Artikel
from backend.controllers.artikel_controller import ArtikelController  # ← penting!

# ============================================================
# ======================= WEB ================================
# ============================================================

artikel_bp = Blueprint("artikel_bp", __name__)
controller = ArtikelController()

# ============================================================
# CREATE ARTIKEL (WEB)
# ============================================================
@artikel_bp.route("/", methods=["POST"])
def create_artikel():
    return controller.create_article()

# ============================================================
# GET ALL ARTIKEL (WEB)
# ============================================================
@artikel_bp.route("/", methods=["GET"])
def get_all():
    return controller.get_all_articles()

# ============================================================
# GET DETAIL ARTIKEL (WEB)
# ============================================================
@artikel_bp.route("/<int:id>", methods=["GET"])
def get_by_id(id):
    return controller.get_article_detail(id)

# ============================================================
# DELETE ARTIKEL (WEB)
# ============================================================
@artikel_bp.route("/<int:id>", methods=["DELETE"])
def delete(id):
    return controller.delete_article(id)


# ============================================================
# ====================== MOBILE ==============================
# ============================================================

artikel_mobile_bp = Blueprint(
    "artikel_mobile_bp",
    __name__,
    url_prefix="/api/mobile/artikel"
)

mobile_controller = ArtikelController()

# ============================================================
# CREATE ARTIKEL (MOBILE)
# ============================================================
@artikel_mobile_bp.route("/", methods=["POST"])
def create_artikel_mobile():
    return mobile_controller.create_article()

# ============================================================
# GET ALL ARTIKEL (MOBILE)
# ============================================================
@artikel_mobile_bp.route("/", methods=["GET"])
def get_all_mobile():
    return mobile_controller.get_all_articles()

# ============================================================
# GET DETAIL ARTIKEL (MOBILE)
# ============================================================
@artikel_mobile_bp.route("/<int:id>", methods=["GET"])
def get_by_id_mobile(id):
    return mobile_controller.get_article_detail(id)

# ============================================================
# DELETE ARTIKEL (MOBILE)
# ============================================================
@artikel_mobile_bp.route("/<int:id>", methods=["DELETE"])
def delete_mobile(id):
    return mobile_controller.delete_article(id)
