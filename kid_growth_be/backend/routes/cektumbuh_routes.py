from flask import Blueprint
from backend.controllers import cektumbuh_controller

# HAPUS url_prefix di sini!
cektumbuh_bp = Blueprint('cektumbuh_routes', __name__) 

# Route ini akan otomatis jadi /api/cektumbuh/ karena diatur di __init__.py
@cektumbuh_bp.route('/', methods=['POST'])
def create():
    return cektumbuh_controller.create_child_growth()

@cektumbuh_bp.route('/', methods=['GET'])
def get_all():
    return cektumbuh_controller.get_all_growth_data()

@cektumbuh_bp.route('/test', methods=['GET'])
def test():
    return {"msg": "cektumbuh hidup ✅"}