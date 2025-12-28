from flask import jsonify
from backend.models.hasil_kuis_model import HasilKuis

class AdminQuizController:

    # ==========================================
    # GET SEMUA HASIL KUIS (ADMIN)
    # ==========================================
    def get_all_quiz_results(self):
        results = HasilKuis.query.all()

        data = []
        for r in results:
            data.append({
                "id": r.id,
                "user_id": r.user_id,
                "username": r.username,
                "nama_anak": r.nama_anak,
                "umur": r.umur,
                "total_skor": r.total_skor,
                "kategori": r.kategori
            })

        return jsonify({
            "success": True,
            "data": data
        })

    # ==========================================
    # DETAIL HASIL KUIS (ADMIN)
    # ==========================================
    def get_quiz_result_detail(self, kuis_id):
        kuis = HasilKuis.query.get_or_404(kuis_id)

        return jsonify({
            "success": True,
            "data": {
                "id": kuis.id,
                "user_id": kuis.user_id,
                "username": kuis.username,
                "nama_anak": kuis.nama_anak,
                "umur": kuis.umur,
                "total_skor": kuis.total_skor,
                "kategori": kuis.kategori,
                "jawaban": kuis.jawaban
            }
        })
