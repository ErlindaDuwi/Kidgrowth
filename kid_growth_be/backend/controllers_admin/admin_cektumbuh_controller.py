from flask import jsonify
from backend.models.cektumbuh_model import CekTumbuh


class AdminCekTumbuhController:

    # ==========================================
    # GET SEMUA HASIL CEK TUMBUH KEMBANG (ADMIN)
    # ==========================================
    def get_all_results(self):
        results = CekTumbuh.query.order_by(
            CekTumbuh.created_at.desc()
        ).all()

        data = []
        for r in results:
            data.append({
                "id": r.id,
                "nama_anak": r.nama_anak,
                "jenis_kelamin": "Laki-laki" if r.jenis_kelamin == "L" else "Perempuan",
                "tanggal_lahir": r.tanggal_lahir.strftime("%Y-%m-%d"),
                "umur_bulan": r.umur_bulan,
                "berat_badan": r.berat_badan,
                "tinggi_badan": r.tinggi_badan,
                "lingkar_kepala": r.lingkar_kepala,
                "status": r.status,
                "keterangan": r.keterangan,
                "created_at": r.created_at.strftime("%Y-%m-%d %H:%M")
            })

        return jsonify({
            "success": True,
            "data": data
        })

    # ==========================================
    # DETAIL HASIL CEK TUMBUH KEMBANG (ADMIN)
    # ==========================================
    def get_result_detail(self, cek_id):
        cek = CekTumbuh.query.get_or_404(cek_id)

        return jsonify({
            "success": True,
            "data": {
                "id": cek.id,
                "nama_anak": cek.nama_anak,
                "jenis_kelamin": "Laki-laki" if cek.jenis_kelamin == "L" else "Perempuan",
                "tanggal_lahir": cek.tanggal_lahir.strftime("%Y-%m-%d"),
                "umur_bulan": cek.umur_bulan,
                "berat_badan": cek.berat_badan,
                "tinggi_badan": cek.tinggi_badan,
                "lingkar_kepala": cek.lingkar_kepala,
                "z_bb": cek.z_bb,
                "z_tb": cek.z_tb,
                "z_lk": cek.z_lk,
                "status": cek.status,
                "keterangan": cek.keterangan,
                "created_at": cek.created_at.strftime("%Y-%m-%d %H:%M")
            }
        })
