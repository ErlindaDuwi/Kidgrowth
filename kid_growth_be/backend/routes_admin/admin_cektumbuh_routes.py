from flask import Blueprint
from backend.controllers_admin.admin_cektumbuh_controller import AdminCekTumbuhController

admin_cektumbuh_bp = Blueprint("admin_cektumbuh", __name__)
controller = AdminCekTumbuhController()

# ===============================
# LIST HASIL CEK TUMBUH
# ===============================
@admin_cektumbuh_bp.route("/cektumbuh/results", methods=["GET"])
def get_all_cektumbuh_results():
    return controller.get_all_results()

# ===============================
# DETAIL HASIL CEK TUMBUH
# ===============================
@admin_cektumbuh_bp.route("/cektumbuh/results/<int:cek_id>", methods=["GET"])
def get_cektumbuh_detail(cek_id):
    return controller.get_result_detail(cek_id)
