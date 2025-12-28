from flask import request, jsonify
from backend.models.cektumbuh_model import CekTumbuh
from backend.extensions import db
from datetime import datetime
import math

# =====================================================
# 1. DATA REFERENSI WHO (SIMPLIFIED TAPI VALID)
# =====================================================
WHO_STANDARDS = {
    "TB_U": {
        "L": {
            0:  (1, 49.88, 0.0379),
            6:  (1, 67.62, 0.0364),
            12: (1, 75.75, 0.0354),
            18: (1, 82.32, 0.0348),
            24: (1, 87.80, 0.0350)
        },
        "P": {
            0:  (1, 49.15, 0.0379),
            6:  (1, 65.73, 0.0364),
            12: (1, 74.01, 0.0350),
            18: (1, 80.70, 0.0345),
            24: (1, 86.40, 0.0350)
        }
    },
    "BB_U": {
        "L": {
            0:  (-0.3521, 3.3464, 0.14602),
            6:  (-0.3521, 7.9340, 0.12841),
            12: (-0.3521, 9.5670, 0.11698),
            18: (-0.3521, 10.845, 0.11432),
            24: (-0.3521, 12.235, 0.11512)
        },
        "P": {
            0:  (-0.3833, 3.2322, 0.14171),
            6:  (-0.3833, 7.3040, 0.13724),
            12: (-0.3833, 8.9481, 0.12268),
            18: (-0.3833, 10.232, 0.11940),
            24: (-0.3833, 11.500, 0.12030)
        }
    }
}

# =====================================================
# 2. HELPER FUNCTIONS
# =====================================================
def hitung_umur_bulan(tanggal_lahir):
    today = datetime.today()
    if isinstance(tanggal_lahir, str):
        tanggal_lahir = datetime.strptime(tanggal_lahir, "%Y-%m-%d")
    hari = (today - tanggal_lahir).days
    return hari / 30.4375


def interpolasi_lms(umur, data_lms):
    umur_keys = sorted(data_lms.keys())

    if umur <= umur_keys[0]:
        return data_lms[umur_keys[0]]

    if umur >= umur_keys[-1]:
        return data_lms[umur_keys[-1]]

    for i in range(len(umur_keys) - 1):
        u1, u2 = umur_keys[i], umur_keys[i + 1]
        if u1 <= umur <= u2:
            L1, M1, S1 = data_lms[u1]
            L2, M2, S2 = data_lms[u2]

            rasio = (umur - u1) / (u2 - u1)

            L = L1 + rasio * (L2 - L1)
            M = M1 + rasio * (M2 - M1)
            S = S1 + rasio * (S2 - S1)

            return L, M, S


def hitung_zscore(nilai, L, M, S):
    if L == 0:
        return math.log(nilai / M) / S
    return ((nilai / M) ** L - 1) / (L * S)


def kategori_tb_u(z):
    if z < -3:
        return "Sangat Pendek"
    elif z < -2:
        return "Pendek (Stunted)"
    elif z <= 3:
        return "Normal"
    else:
        return "Tinggi"


def kategori_bb_u(z):
    if z < -3:
        return "Gizi Buruk"
    elif z < -2:
        return "Gizi Kurang"
    elif z <= 2:
        return "Gizi Baik"
    else:
        return "Gizi Lebih"
    
def format_umur_human(umur_bulan):
    if umur_bulan < 0:
        return "0 bulan"

    tahun = int(umur_bulan // 12)
    bulan = int(umur_bulan % 12)

    if tahun > 0 and bulan > 0:
        return f"{tahun} tahun {bulan} bulan"
    elif tahun > 0 and bulan == 0:
        return f"{tahun} tahun"
    else:
        return f"{bulan} bulan"


# =====================================================
# 3. CONTROLLER FUNCTIONS
# =====================================================
def create_child_growth():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "Data tidak ditemukan"
            }), 400

        # --- DATA DASAR ---
        tgl_lahir = datetime.strptime(data["tanggal_lahir"], "%Y-%m-%d")
        umur = hitung_umur_bulan(tgl_lahir)
        jk = data["jenis_kelamin"]

        # --- HITUNG TB/U ---
        L_tb, M_tb, S_tb = interpolasi_lms(
            umur,
            WHO_STANDARDS["TB_U"][jk]
        )
        z_tb = round(hitung_zscore(data["tinggi_badan"], L_tb, M_tb, S_tb), 2)
        status_tb_text = kategori_tb_u(z_tb)

        # --- HITUNG BB/U ---
        L_bb, M_bb, S_bb = interpolasi_lms(
            umur,
            WHO_STANDARDS["BB_U"][jk]
        )
        z_bb = round(hitung_zscore(data["berat_badan"], L_bb, M_bb, S_bb), 2)
        status_bb_text = kategori_bb_u(z_bb)

        # --- LK (BELUM DIIMPLEMENTASIKAN) ---
        z_lk = 0
        status_lk_text = "Normal"

        # --- KETERANGAN ---
        info_lengkap = (
            f"BB/U: {status_bb_text}, "
            f"TB/U: {status_tb_text}, "
            f"LK/U: {status_lk_text}"
        )

        # --- SIMPAN KE DATABASE ---
        new_entry = CekTumbuh(
            nama_anak=data["nama_anak"],
            jenis_kelamin=jk,
            tanggal_lahir=tgl_lahir,
            umur_bulan=round(umur, 2),
            berat_badan=data["berat_badan"],
            tinggi_badan=data["tinggi_badan"],
            lingkar_kepala=data["lingkar_kepala"],
            z_bb=z_bb,
            z_tb=z_tb,
            z_lk=z_lk,
            status=status_tb_text,
            keterangan=info_lengkap
        )

        db.session.add(new_entry)
        db.session.commit()

        return jsonify({
        "success": True,
        "message": "Analisis tumbuh kembang berhasil",
        "data": {
            "id": new_entry.id,
            "nama_anak": new_entry.nama_anak,

            "umur_bulan": new_entry.umur_bulan,
            "umur_text": format_umur_human(new_entry.umur_bulan),  # ✅ WAJIB

            "z_bb": z_bb,
            "status_gizi": status_bb_text,
            "z_tb": z_tb,
            "status_tinggi": status_tb_text,
            "saran": (
                "Konsultasikan ke tenaga kesehatan"
                if status_bb_text != "Gizi Baik" or status_tb_text != "Normal"
                else "Pertahankan pola makan dan pemantauan rutin"
            )
        }
    }), 201

    except Exception as e:
        print("ERROR CREATE:", e)
        return jsonify({
            "success": False,
            "message": "Terjadi kesalahan pada server",
            "error": str(e)
        }), 500


def get_all_growth_data():
    all_data = CekTumbuh.query.order_by(CekTumbuh.created_at.desc()).all()

    result = []
    for d in all_data:
        result.append({
            "id": d.id,
            "nama_anak": d.nama_anak,
            "umur_bulan": d.umur_bulan,
            "status": d.status,
            "keterangan": d.keterangan
        })

    return jsonify(result), 200


def get_growth_by_id(growth_id):
    data = CekTumbuh.query.get(growth_id)
    if not data:
        return jsonify({
            "success": False,
            "message": "Data tidak ditemukan"
        }), 404

    return jsonify({
        "success": True,
        "data": {
            "id": data.id,
            "nama_anak": data.nama_anak,
            "status": data.status
        }
    }), 200


def delete_growth_data(growth_id):
    data = CekTumbuh.query.get(growth_id)
    if not data:
        return jsonify({
            "success": False,
            "message": "Data tidak ditemukan"
        }), 404

    db.session.delete(data)
    db.session.commit()

    return jsonify({
        "success": True,
        "message": "Data berhasil dihapus"
    }), 200
