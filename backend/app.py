from flask import Flask, jsonify
from flask_cors import CORS
from config import SQLALCHEMY_DATABASE_URI
from extensions import db
from routes.books import books_bp
from routes.recommend import recommend_bp


def create_app():
    app = Flask(__name__)

    # ── Database config ───────────────────────────────────────────────────────
    app.config["SQLALCHEMY_DATABASE_URI"] = SQLALCHEMY_DATABASE_URI
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # ── Fix: disable strict_slashes globally ─────────────────────────────────
    # Without this, POST /books (no trailing slash) gets a 308 redirect.
    # Axios does NOT resend the body on a redirect → request silently fails.
    app.url_map.strict_slashes = False

    # ── Extensions ────────────────────────────────────────────────────────────
    db.init_app(app)

    # ── CORS: explicitly allow all methods including POST/PUT/DELETE ──────────
    CORS(app, resources={r"/*": {"origins": "*"}},
         allow_headers=["Content-Type"],
         methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"])

    # ── Auto-create MySQL tables ──────────────────────────────────────────────
    # Done inside app_context AFTER db.init_app — avoids startup crash
    with app.app_context():
        try:
            db.create_all()
            print("✅ MySQL tables ready")
        except Exception as e:
            print(f"⚠️  DB not ready yet: {e}")

    # ── Blueprints ────────────────────────────────────────────────────────────
    app.register_blueprint(books_bp)       # /books
    app.register_blueprint(recommend_bp)   # /recommend

    # ── Root ─────────────────────────────────────────────────────────────────
    @app.get("/")
    def root():
        return jsonify({"message": "Welcome To Book Recommender API"})

    @app.get("/health")
    def health():
        return jsonify({"status": "ok", "database": "mysql"})

    # ── Global error handlers ─────────────────────────────────────────────────
    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"message": str(e)}), 404

    @app.errorhandler(500)
    def server_error(e):
        return jsonify({"message": "Internal server error", "detail": str(e)}), 500

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True, port=5555)
