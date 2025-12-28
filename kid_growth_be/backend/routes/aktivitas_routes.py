from flask import Blueprint
from backend.controllers.aktivitas_controller import AktivitasController

aktivitas_routes = Blueprint("aktivitas_routes", __name__)
controller = AktivitasController()

# =======================
# WEBSITE ROUTES
# =======================

# Ambil semua aktivitas (WEB)
aktivitas_routes.route("/aktivitas", methods=["GET"])(
    controller.get_all_aktivitas
)

# Detail aktivitas berdasarkan ID (WEB)
aktivitas_routes.route("/aktivitas/<int:id>", methods=["GET"])(
    controller.get_aktivitas_by_id
)

# Tambah aktivitas (WEB / ADMIN)
aktivitas_routes.route("/aktivitas", methods=["POST"])(
    controller.create_aktivitas
)

# Hapus aktivitas (WEB / ADMIN)
aktivitas_routes.route("/aktivitas/<int:id>", methods=["DELETE"])(
    controller.delete_aktivitas
)


# =======================
# MOBILE ROUTES
# =======================

# Ambil semua aktivitas (MOBILE)
aktivitas_routes.route("/mobile/aktivitas", methods=["GET"])(
    controller.get_all_aktivitas
)

# Detail aktivitas (MOBILE)
aktivitas_routes.route("/mobile/aktivitas/<int:id>", methods=["GET"])(
    controller.get_aktivitas_by_id
)
