from backend.extensions import db

class HasilKuis(db.Model):
    __tablename__ = "hasil_kuis"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, nullable=True)
    username = db.Column(db.String(100), nullable=True)
    nama_anak = db.Column(db.String(100), nullable=True)
    umur = db.Column(db.Integer, nullable=False)
    total_skor = db.Column(db.Integer, nullable=False)
    kategori = db.Column(db.String(255), nullable=False)
    jawaban = db.Column(db.Text, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "username": self.username,
            "nama_anak": self.nama_anak,
            "umur": self.umur,
            "total_skor": self.total_skor,
            "kategori": self.kategori,
            "jawaban": self.jawaban
        }
