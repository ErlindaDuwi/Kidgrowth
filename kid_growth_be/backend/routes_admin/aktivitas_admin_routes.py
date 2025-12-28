from flask import Blueprint
from backend.controllers_admin.aktivitas_admin_controller import AktivitasAdminController

aktivitas_admin_bp = Blueprint(
    "aktivitas_admin_bp",
    __name__
)

@aktivitas_admin_bp.route("/admin/aktivitas", methods=["GET"])
def get_all():
    return AktivitasAdminController.get_all()

@aktivitas_admin_bp.route("/admin/aktivitas", methods=["POST"])
def create():
    return AktivitasAdminController.create()

@aktivitas_admin_bp.route("/admin/aktivitas/<int:id>", methods=["PUT"])
def update(id):
    return AktivitasAdminController.update(id)

@aktivitas_admin_bp.route("/admin/aktivitas/<int:id>", methods=["DELETE"])
def delete(id):
    return AktivitasAdminController.delete(id)
