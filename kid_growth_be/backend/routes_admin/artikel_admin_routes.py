from flask import Blueprint
from backend.controllers_admin.artikel_admin_controller import ArtikelAdminController

artikel_admin_routes = Blueprint("artikel_admin_routes", __name__)

artikel_admin_routes.route("/admin/artikel", methods=["GET"])(
    ArtikelAdminController.get_all
)

artikel_admin_routes.route("/admin/artikel", methods=["POST"])(
    ArtikelAdminController.create
)


artikel_admin_routes.route("/admin/artikel/<int:id>", methods=["PUT"])(
    ArtikelAdminController.update
)

artikel_admin_routes.route("/admin/artikel/<int:id>", methods=["DELETE"])(
    ArtikelAdminController.delete
)
