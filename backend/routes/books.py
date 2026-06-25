from flask import Blueprint, request, jsonify
from extensions import db
from models import Book

# strict_slashes=False here too — belt AND suspenders
books_bp = Blueprint("books", __name__, url_prefix="/books")


# ── GET /books ────────────────────────────────────────────────────────────────
@books_bp.get("/", strict_slashes=False)
def get_all_books():
    books = Book.query.order_by(Book.created_at.desc()).all()
    return jsonify({"count": len(books), "data": [b.to_dict() for b in books]}), 200


# ── GET /books/<id> ───────────────────────────────────────────────────────────
@books_bp.get("/<int:book_id>", strict_slashes=False)
def get_book(book_id):
    book = Book.query.get_or_404(book_id, description="Book not found")
    return jsonify(book.to_dict()), 200


# ── POST /books ───────────────────────────────────────────────────────────────
@books_bp.post("/", strict_slashes=False)
def create_book():
    data = request.get_json(silent=True)  # silent=True prevents 400 on bad Content-Type

    if not data:
        return jsonify({"message": "Request body is missing or not valid JSON"}), 400

    title       = (data.get("title") or "").strip()
    author      = (data.get("author") or "").strip()
    publish_year = data.get("publishYear")

    if not title or not author or not publish_year:
        return jsonify({"message": "Send all required fields: title, author, publishYear"}), 400

    try:
        new_book = Book(
            title=title,
            author=author,
            publish_year=int(publish_year),
            category=data.get("category") or "General",
            description=data.get("description") or "",
            subtitle=data.get("subtitle") or "",
            pages=int(data["pages"]) if data.get("pages") else None,
        )
        db.session.add(new_book)
        db.session.commit()
        return jsonify(new_book.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"message": f"Database error: {str(e)}"}), 500


# ── PUT /books/<id> ───────────────────────────────────────────────────────────
@books_bp.put("/<int:book_id>", strict_slashes=False)
def update_book(book_id):
    book = Book.query.get_or_404(book_id, description="Book not found")
    data = request.get_json(silent=True)

    if not data:
        return jsonify({"message": "Request body missing"}), 400

    title        = (data.get("title") or "").strip()
    author       = (data.get("author") or "").strip()
    publish_year = data.get("publishYear")

    if not title or not author or not publish_year:
        return jsonify({"message": "Send all required fields: title, author, publishYear"}), 400

    try:
        book.title        = title
        book.author       = author
        book.publish_year = int(publish_year)
        book.category     = data.get("category") or book.category
        book.description  = data.get("description") if data.get("description") is not None else book.description
        book.subtitle     = data.get("subtitle") if data.get("subtitle") is not None else book.subtitle
        book.pages        = int(data["pages"]) if data.get("pages") else book.pages

        db.session.commit()
        return jsonify({"message": "Book updated successfully", "data": book.to_dict()}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"message": f"Database error: {str(e)}"}), 500


# ── DELETE /books/<id> ────────────────────────────────────────────────────────
@books_bp.delete("/<int:book_id>", strict_slashes=False)
def delete_book(book_id):
    book = Book.query.get_or_404(book_id, description="Book not found")
    try:
        db.session.delete(book)
        db.session.commit()
        return jsonify({"message": "Book deleted successfully"}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"message": f"Database error: {str(e)}"}), 500
