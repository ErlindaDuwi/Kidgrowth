from backend import create_app
from backend.extensions import db

app = create_app()

with app.app_context():
    # Import semua model
    from backend.models import user_model, artikel_model, hasil_kuis_model
    db.create_all()

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)