import React, { useState } from "react";
import axios from "axios";

const DiscoverBooks = () => {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(
          query
        )}&fields=title,author_name,first_publish_year,key,language,cover_i`
      );
      const data = await res.json();

      const filtered = (data.docs || []).filter((book) => {
        const langs = Array.isArray(book.language)
          ? book.language
          : [book.language];
        return langs.some((l) => l === "eng" || l === "hin") && book.cover_i;
      });

      setBooks(filtered);
    } catch (err) {
      console.error("Error fetching books", err);
      setBooks([]);
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") search();
  };

  const saveToLibrary = async (book) => {
    try {
      await axios.post("http://localhost:5555/books", {
        title: book.title,
        author: book.author_name ? book.author_name[0] : "Unknown",
        publishYear: book.first_publish_year || 0,
      });
      alert("📖 Added to your library");
    } catch (err) {
      console.error("Error saving book", err);
      alert("Failed to save book");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f1e8] px-6 py-12 font-serif">
      {/* title */}
      <h1 className="text-4xl font-bold text-center text-[#4b3d2c] mb-6 drop-shadow">
        🔍 Discover Your Next Read
      </h1>
      <p className="text-center text-[#6b5a47] mb-10 italic text-lg">
        “Search the world of stories and add the ones that resonate with you.”
      </p>

      {/* search box */}
      <div className="max-w-3xl mx-auto bg-[#fffaf3] border border-[#d5c1a1] p-6 rounded-2xl shadow-md">
        <div className="flex gap-3 flex-col sm:flex-row">
          <input
            className="flex-1 px-4 py-3 rounded-full bg-[#fdf8ee] border border-[#c9b79a] focus:outline-none focus:ring-2 focus:ring-[#b59b78] text-[#4b3d2c]"
            placeholder="Search book title or author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            onClick={search}
            className="px-6 py-3 rounded-full font-semibold bg-[#4b3d2c] text-white hover:bg-[#3a2f21] shadow transition-all"
          >
            Search
          </button>
        </div>
      </div>

      {/* results */}
      <div className="mt-10 max-w-6xl mx-auto">
        {loading && (
          <p className="text-center text-[#6b5a47] text-xl mt-10">
            Searching the shelves...
          </p>
        )}

        {!loading && books.length === 0 && query && (
          <p className="text-center text-[#6b5a47] text-xl mt-10">
            No books found — try a full author name or accurate title.
          </p>
        )}

        {/* grid */}
        <div className="grid gap-6 mt-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => {
            const coverUrl = book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : "https://via.placeholder.com/200x300?text=No+Cover";
            const openLibraryUrl = `https://openlibrary.org${book.key}`;

            return (
              <div
                key={book.key}
                className="bg-[#fffdf6] border border-[#e2d5be] rounded-2xl shadow hover:shadow-xl transition-all p-4 flex flex-col"
              >
                <a
                  href={openLibraryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1"
                >
                  <img
                    src={coverUrl}
                    alt={book.title}
                    className="w-full h-60 object-cover rounded-xl shadow mb-4"
                  />
                  <h3 className="text-lg font-semibold text-[#4b3d2c] mb-1">
                    {book.title}
                  </h3>
                  {book.author_name && (
                    <p className="text-sm text-[#6b5a47]">
                      {book.author_name.join(", ")}
                    </p>
                  )}
                  {book.first_publish_year && (
                    <p className="text-sm text-[#8a7860] mt-1">
                      {book.first_publish_year}
                    </p>
                  )}
                </a>

                <button
                  onClick={() => saveToLibrary(book)}
                  className="mt-4 py-2 w-full text-sm rounded-full bg-[#4b3d2c] text-white hover:bg-[#3a2f21] font-semibold shadow transition-all"
                >
                  ➕ Save to Library
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DiscoverBooks;
