from flask import Blueprint
from backend.controllers_admin.admin_quiz_controller import AdminQuizController

admin_quiz_bp = Blueprint("admin_quiz", __name__)
controller = AdminQuizController()

@admin_quiz_bp.route("/quiz/results", methods=["GET"])
def get_all_results():
    return controller.get_all_quiz_results()

@admin_quiz_bp.route("/quiz/results/<int:kuis_id>", methods=["GET"])
def get_detail_result(kuis_id):
    return controller.get_quiz_result_detail(kuis_id)
