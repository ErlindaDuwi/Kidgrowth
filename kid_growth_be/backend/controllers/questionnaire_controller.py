from flask import request, jsonify
from backend.extensions import db
from backend.models.hasil_kuis_model import HasilKuis
from backend.models.user_model import User
import json

class QuestionnaireController:

    # Mapping jawaban → skor
    score_map = {
        "selalu": 4,
        "sering": 3,
        "kadang kadang": 2,
        "tidak pernah": 1
    }

    def hitung_kategori(self, score):
        if score >= 35:
            return "Sangat Baik – Anda sangat peduli terhadap tumbuh kembang anak."
        elif score >= 25:
            return "Baik – Anda sudah cukup memperhatikan tumbuh kembang anak."
        elif score >= 15:
            return "Cukup – Anda perlu meningkatkan stimulasi anak secara rutin."
        else:
            return "Perlu Perhatian – Segera lakukan stimulasi lebih aktif dan rutin untuk anak Anda."

    # =====================================================
    # CREATE / menyimpan hasil kuis (WEB)
    # =====================================================
    def create_questionnaire(self):
        if not request.is_json:
            return jsonify({"message": "Request harus berupa JSON"}), 400

        data = request.get_json()

        user_id = data.get("user_id")
        if not user_id:
            return jsonify({"message": "user_id wajib dikirim"}), 400

        try:
            user_id = int(user_id)
        except ValueError:
            return jsonify({"message": "user_id tidak valid"}), 400

        user = User.query.get(user_id)
        if not user:
            return jsonify({"message": "User tidak ditemukan"}), 404

        username = user.username
        nama_anak = user.nama_anak

        umur = data.get("umur_anak")
        if umur is None:
            return jsonify({"message": "umur_anak wajib dikirim"}), 400

        jawaban_list = data.get("jawaban")
        if not jawaban_list or not isinstance(jawaban_list, list):
            return jsonify({"message": "jawaban harus berupa list dan tidak boleh kosong"}), 400

        total_skor = 0
        jawaban_normalized = []

        for j in jawaban_list:
            j_normal = j.lower().replace("-", " ").strip()
            jawaban_normalized.append(j_normal)
            total_skor += self.score_map.get(j_normal, 0)

        kategori = self.hitung_kategori(total_skor)

        hasil = HasilKuis(
            user_id=user_id,
            username=username,
            nama_anak=nama_anak,
            umur=umur,
            total_skor=total_skor,
            kategori=kategori,
            jawaban=json.dumps(jawaban_normalized)
        )

        db.session.add(hasil)
        db.session.commit()

        return jsonify({
            "message": "Hasil kuisioner berhasil disimpan",
            "hasil_id": hasil.id,
            "total_skor": total_skor,
            "kategori": kategori
        }), 201

    # =====================================================
    # GET SEMUA HASIL (WEB)
    # =====================================================
    def get_all_questionnaire(self):
        items = HasilKuis.query.order_by(HasilKuis.id.desc()).all()
        return jsonify([i.to_dict() for i in items])

    # =====================================================
    # GET HASIL BY ID (WEB)
    # =====================================================
    def get_questionnaire_by_id(self, id):
        item = HasilKuis.query.get(id)
        if not item:
            return jsonify({"message": "Data tidak ditemukan"}), 404
        return jsonify(item.to_dict())

    # =====================================================
    # GET HASIL TERBARU PER USER (WEB)
    # =====================================================
    def get_latest_questionnaire(self):
        user_id = request.args.get("user_id")

        if not user_id:
            return jsonify({"message": "user_id harus dikirim"}), 400

        try:
            user_id = int(user_id)
        except ValueError:
            return jsonify({"message": "user_id tidak valid"}), 400

        item = (
            HasilKuis.query
            .filter_by(user_id=user_id)
            .order_by(HasilKuis.id.desc())
            .first()
        )

        if not item:
            return jsonify({"message": "Belum ada data kuis"}), 404

        return jsonify(item.to_dict())

    # =====================================================
    # GET HASIL PALING AWAL (WEB)
    # =====================================================
    def get_earliest_questionnaire(self):
        item = HasilKuis.query.order_by(HasilKuis.id.asc()).first()

        if not item:
            return jsonify({"message": "Belum ada data kuis"}), 404

        return jsonify(item.to_dict())

    # =====================================================
    # ================== MOBILE ===========================
    # =====================================================

    # CREATE / menyimpan hasil kuis (MOBILE)
    def create_questionnaire_mobile(self):
        return self.create_questionnaire()

    # GET SEMUA HASIL (MOBILE)
    def get_all_questionnaire_mobile(self):
        return self.get_all_questionnaire()

    # GET HASIL BY ID (MOBILE)
    def get_questionnaire_by_id_mobile(self, id):
        return self.get_questionnaire_by_id(id)

    # GET HASIL TERBARU PER USER (MOBILE)
    def get_latest_questionnaire_mobile(self):
        return self.get_latest_questionnaire()

    # GET HASIL PALING AWAL (MOBILE)
    def get_earliest_questionnaire_mobile(self):
        return self.get_earliest_questionnaire()
