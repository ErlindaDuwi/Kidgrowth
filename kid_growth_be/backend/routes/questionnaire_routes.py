from flask import Blueprint
from backend.controllers.questionnaire_controller import QuestionnaireController

questionnaire_bp = Blueprint("questionnaire", __name__)
controller = QuestionnaireController()

# =========================
# WEBSITE ROUTES
# =========================

# Submit hasil kuis (WEBSITE)
questionnaire_bp.route("/",methods=["POST"])(controller.create_questionnaire)

# Ambil semua hasil kuis (WEBSITE)
questionnaire_bp.route("/",methods=["GET"])(controller.get_all_questionnaire)

# Ambil hasil kuis by ID (WEBSITE)
questionnaire_bp.route("/<int:id>",methods=["GET"])(controller.get_questionnaire_by_id)

# Ambil hasil kuis terbaru (WEBSITE)
questionnaire_bp.route("/latest",methods=["GET"])(controller.get_latest_questionnaire)


# =========================
# MOBILE ROUTES
# =========================

# Submit hasil kuis (MOBILE)
questionnaire_bp.route("/mobile/submit",methods=["POST"])(controller.create_questionnaire)

# Ambil hasil kuis terbaru user (MOBILE)
questionnaire_bp.route("/mobile/latest",methods=["GET"])(controller.get_latest_questionnaire)

# Ambil hasil kuis pertama (opsional)
questionnaire_bp.route("/mobile/earliest",methods=["GET"])(controller.get_earliest_questionnaire)