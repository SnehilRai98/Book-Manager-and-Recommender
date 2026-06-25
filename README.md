# Book Recommendation System
### Flask + MySQL + SQLAlchemy + TF-IDF · React + Vite + Tailwind

---

## Project Structure

```
BookRecommender/
├── backend/
│   ├── app.py               ← Flask entry point (run this)
│   ├── config.py            ← Reads .env, builds MySQL URL
│   ├── extensions.py        ← Shared db = SQLAlchemy() instance
│   ├── models.py            ← Book SQL table definition
│   ├── recommender.py       ← TF-IDF + cosine similarity engine
│   ├── seed.py              ← Load 10 sample books (run once)
│   ├── requirements.txt
│   ├── .env.example         ← Copy to .env and fill credentials
│   └── routes/
│       ├── books.py         ← CRUD: /books
│       └── recommend.py     ← AI: /recommend/<id>
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.cjs
    ├── postcss.config.cjs
    ├── eslint.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── pages/
        │   ├── Home.jsx          ← unchanged
        │   ├── CreateBook.jsx    ← updated: category + description
        │   ├── ShowBook.jsx      ← updated: recommendations section
        │   ├── EditBook.jsx      ← updated: category + description
        │   ├── DeleteBook.jsx    ← unchanged
        │   └── DiscoverBooks.jsx ← unchanged
        └── components/
            ├── BackButton.jsx
            ├── Spinner.jsx
            └── home/
                ├── BooksTable.jsx
                ├── BooksCard.jsx
                ├── BookSingleCard.jsx
                └── BookModal.jsx
```

---

## Setup: Step by Step

### Step 1 — MySQL
```bash
# Make sure MySQL is running, then:
mysql -u root -p
CREATE DATABASE book_recommender;
EXIT;
```

### Step 2 — Backend
```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create your .env file
cp .env.example .env
# Open .env and set your MySQL password

# Run the Flask server (port 5555)
python app.py

# In a new terminal — seed 10 sample books (run once)
python seed.py
```

### Step 3 — Frontend
```bash
cd frontend
npm install
npm run dev
# Opens at http://localhost:3000
```

---

## API Endpoints

| Method | URL                    | What it does                      |
|--------|------------------------|-----------------------------------|
| GET    | /books                 | All books `{ count, data }`       |
| POST   | /books                 | Add a book                        |
| GET    | /books/`<id>`          | Get one book                      |
| PUT    | /books/`<id>`          | Update a book                     |
| DELETE | /books/`<id>`          | Delete a book                     |
| GET    | /recommend/`<id>`      | Top 5 similar books (TF-IDF)      |
| GET    | /recommend/search/`<q>`| Search library by similarity      |
| GET    | /health                | `{ status: ok, database: mysql }` |

---

## How Recommendation Works

```
User opens ShowBook for "The Alchemist"
        ↓
GET /recommend/1
        ↓
Fetch all books from MySQL as list of dicts
        ↓
Build feature string per book (Pandas):
   title + author + category + description + subtitle → one string
        ↓
TF-IDF Vectorization (scikit-learn):
   Each book → numeric vector
   Rare important words get higher weight (e.g. "dystopian", "shepherd")
   Common words get near-zero weight (e.g. "the", "a", "is")
        ↓
Cosine Similarity:
   Measure angle between target vector and all other vectors
   1.0 = identical direction (very similar)
   0.0 = perpendicular (nothing in common)
        ↓
Sort descending, return top 5 with similarity_score
        ↓
React ShowBook renders "You Might Also Like" cards with % match
```

---

## MySQL Table Created Automatically

```sql
CREATE TABLE books (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(255) NOT NULL,
    author       VARCHAR(255) NOT NULL,
    publish_year INT NOT NULL,
    category     VARCHAR(100) DEFAULT 'General',
    description  TEXT,
    subtitle     VARCHAR(500),
    pages        INT,
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at   DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```
