from backend.extensions import db
from datetime import datetime

class CekTumbuh(db.Model):
    __tablename__ = "cektumbuh"

    id = db.Column(db.Integer, primary_key=True)

    # Identitas Anak
    nama_anak = db.Column(db.String(100), nullable=False)
    jenis_kelamin = db.Column(db.String(1), nullable=False)  # L / P
    tanggal_lahir = db.Column(db.Date, nullable=False)
    umur_bulan = db.Column(db.Float, nullable=False)

    # Data Antropometri
    berat_badan = db.Column(db.Float, nullable=False)
    tinggi_badan = db.Column(db.Float, nullable=False)
    lingkar_kepala = db.Column(db.Float, nullable=False)

    # Z-Score WHO
    z_bb = db.Column(db.Float)
    z_tb = db.Column(db.Float)
    z_lk = db.Column(db.Float)

    # Status & Keterangan
    status = db.Column(db.String(50))       # contoh: Normal / Pendek
    keterangan = db.Column(db.Text)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)
