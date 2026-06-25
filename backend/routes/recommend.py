from flask import Blueprint, jsonify
from models import Book
from recommender import get_recommendations

recommend_bp = Blueprint("recommend", __name__, url_prefix="/recommend")


# ── GET /recommend/<id> ───────────────────────────────────────────────────────
@recommend_bp.get("/<int:book_id>", strict_slashes=False)
def recommend(book_id):
    target   = Book.query.get_or_404(book_id, description="Book not found")
    all_books = [b.to_dict() for b in Book.query.all()]

    if len(all_books) < 2:
        return jsonify({
            "message": "Add more books to get recommendations.",
            "recommendations": []
        }), 200

    recommendations = get_recommendations(target.to_dict(), all_books, top_n=5)
    return jsonify({"for": target.to_dict(), "recommendations": recommendations}), 200


# ── GET /recommend/search/<query> ─────────────────────────────────────────────
@recommend_bp.get("/search/<string:query>", strict_slashes=False)
def search_similar(query):
    all_books = [b.to_dict() for b in Book.query.all()]
    if not all_books:
        return jsonify({"results": []}), 200

    query_book = {
        "id": -1, "title": query, "author": query,
        "category": query, "description": query, "subtitle": "",
    }
    results = get_recommendations(query_book, [query_book] + all_books, top_n=5)
    return jsonify({"results": results}), 200
