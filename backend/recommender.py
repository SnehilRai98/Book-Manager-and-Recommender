import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def build_feature_string(book: dict) -> str:
    """
    Combine all text fields into one string for TF-IDF vectorization.

    The more fields we combine, the richer the similarity calculation.
    Example output: "Paulo Coelho Fiction A shepherd discovers treasure..."
    """
    parts = [
        book.get("author", ""),
        book.get("category", ""),
        book.get("description", ""),
        book.get("subtitle", ""),
        book.get("title", ""),
    ]
    return " ".join(filter(None, parts)).lower()


def get_recommendations(target_book: dict, all_books: list[dict], top_n: int = 5) -> list[dict]:
    """
    Core recommendation engine using TF-IDF + Cosine Similarity.

    How it works:
    1. Build a 'feature string' for every book (author + category + description etc.)
    2. TF-IDF vectorizer converts each string into a numeric vector.
       - TF (Term Frequency): how often a word appears in THIS book's features
       - IDF (Inverse Document Frequency): penalizes words common across ALL books
       - Result: rare, meaningful words get higher weight
    3. Cosine similarity measures the angle between two vectors.
       - Score of 1.0 = identical direction (very similar)
       - Score of 0.0 = perpendicular (nothing in common)
    4. Sort by similarity score descending, return top N (excluding the target itself).

    This is exactly the technique used by Netflix, Spotify, and Amazon
    for content-based filtering.

    Args:
        target_book: The book we want recommendations for (dict with id, title, etc.)
        all_books:   All books in the library (list of dicts)
        top_n:       How many recommendations to return

    Returns:
        List of dicts, each book with an added 'similarity_score' field
    """
    if len(all_books) < 2:
        return []

    # Step 1: Build feature strings for all books
    df = pd.DataFrame(all_books)
    df["features"] = df.apply(build_feature_string, axis=1)

    # Step 2: TF-IDF vectorization
    # stop_words='english' removes words like "the", "a", "is" that add no meaning
    vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
    tfidf_matrix = vectorizer.fit_transform(df["features"])
    # tfidf_matrix shape: (num_books, num_unique_words)

    # Step 3: Find the index of the target book
    target_indices = df.index[df["id"] == target_book["id"]].tolist()
    if not target_indices:
        return []
    target_idx = target_indices[0]

    # Step 4: Compute cosine similarity between target and all other books
    target_vector = tfidf_matrix[target_idx]
    similarity_scores = cosine_similarity(target_vector, tfidf_matrix).flatten()
    # similarity_scores is a 1D array of length num_books

    # Step 5: Sort by score, exclude the book itself (score = 1.0 with itself)
    scored = list(enumerate(similarity_scores))
    scored = [(i, score) for i, score in scored if i != target_idx]
    scored.sort(key=lambda x: x[1], reverse=True)

    # Step 6: Return top N with scores attached
    recommendations = []
    for idx, score in scored[:top_n]:
        book = all_books[idx].copy()
        book["similarity_score"] = round(float(score), 4)
        recommendations.append(book)

    return recommendations
