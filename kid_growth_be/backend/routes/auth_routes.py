from flask import Blueprint
from backend.controllers.auth_controller import AuthController

auth_routes = Blueprint("auth_routes", __name__)
controller = AuthController()

# =======================
# WEBSITE ROUTES
# =======================
auth_routes.route("/register", methods=["POST"])(controller.register)
auth_routes.route("/login", methods=["POST"])(controller.login)
auth_routes.route("/update_profile", methods=["PUT"])(controller.update_profile)
auth_routes.route("/delete_photo/<int:user_id>",methods=["DELETE"])(controller.delete_photo)

# =======================
# MOBILE ROUTES
# =======================
auth_routes.route("/mobile/register", methods=["POST"])(controller.register_mobile)
auth_routes.route("/mobile/login", methods=["POST"])(controller.login_mobile)
auth_routes.route("/mobile/upload_photo", methods=["POST"])(controller.upload_photo_mobile)
auth_routes.route("/mobile/update_profile", methods=["PUT"])(controller.update_profile_mobile)
auth_routes.route("/mobile/delete_photo", methods=["DELETE"])(controller.delete_photo_mobile)
