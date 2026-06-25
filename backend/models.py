from extensions import db
from sqlalchemy.sql import func


class Book(db.Model):
    """
    MySQL Table: books

    Extended from the original 3-field schema (title, author, publishYear).
    Added: category, description, pages, subtitle
    These fields are already expected by your existing React components
    (BooksTable, BooksCard, BookSingleCard, BookModal all reference them).

    SQL equivalent:
        CREATE TABLE books (
            id           INT AUTO_INCREMENT PRIMARY KEY,
            title        VARCHAR(255) NOT NULL,
            author       VARCHAR(255) NOT NULL,
            publish_year INT          NOT NULL,
            category     VARCHAR(100) DEFAULT 'General',
            description  TEXT,
            subtitle     VARCHAR(500),
            pages        INT,
            created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at   DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
    """
    __tablename__ = "books"

    id           = db.Column(db.Integer, primary_key=True, autoincrement=True)
    title        = db.Column(db.String(255), nullable=False)
    author       = db.Column(db.String(255), nullable=False)
    publish_year = db.Column(db.Integer, nullable=False)
    category     = db.Column(db.String(100), default="General")
    description  = db.Column(db.Text, nullable=True)
    subtitle     = db.Column(db.String(500), nullable=True)
    pages        = db.Column(db.Integer, nullable=True)
    # server_default / onupdate use MySQL's own NOW() — most reliable for MySQL
    created_at   = db.Column(db.DateTime, server_default=func.now())
    updated_at   = db.Column(db.DateTime, server_default=func.now(),
                             onupdate=func.now())

    def to_dict(self):
        """
        Serialize to JSON.
        Uses camelCase to match what the React frontend already expects.
        """
        return {
            "id":          self.id,
            "title":       self.title,
            "author":      self.author,
            "publishYear": self.publish_year,
            "category":    self.category or "General",
            "description": self.description or "",
            "subtitle":    self.subtitle or "",
            "pages":       self.pages,
            "createdAt":   self.created_at.isoformat() if self.created_at else None,
            "updatedAt":   self.updated_at.isoformat() if self.updated_at else None,
        }
