from flask import Blueprint
from backend.controllers_admin.admin_user_controller import AdminUserController

admin_user_routes = Blueprint("admin_user_routes", __name__)
controller = AdminUserController()

# =============================
# GET USERS
# =============================
admin_user_routes.route(
    "/users",
    methods=["GET"]
)(controller.get_all_users)

# =============================
# UPDATE USER
# =============================
admin_user_routes.route(
    "/users/<int:user_id>",
    methods=["PUT"]
)(controller.update_user)

# =============================
# DELETE USER
# =============================
admin_user_routes.route(
    "/users/<int:user_id>",
    methods=["DELETE"]
)(controller.delete_user)

# =============================
# GET ADMINS
# =============================
admin_user_routes.route(
    "/admins",
    methods=["GET"]
)(controller.get_all_admins)

# =============================
# TAMBAH ADMIN
# =============================
admin_user_routes.route(
    "/admins",
    methods=["POST"]
)(controller.create_admin)

admin_user_routes.route("/admins/<int:admin_id>", methods=["PUT"])(controller.update_admin)
admin_user_routes.route("/admins/<int:admin_id>", methods=["DELETE"])(controller.delete_admin)


