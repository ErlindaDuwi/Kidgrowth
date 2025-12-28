from flask import Blueprint
from ..controllers_admin.auth_admin_controller import AuthAdminController

authadmin_routes = Blueprint("auth_admin_routes", __name__)
controller = AuthAdminController()

authadmin_routes.route("/login", methods=["POST"])(controller.login)
