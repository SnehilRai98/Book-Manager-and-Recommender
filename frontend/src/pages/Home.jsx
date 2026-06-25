import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../components/Spinner";
import { Link } from "react-router-dom";
import { MdOutlineAddBox } from "react-icons/md";
import BooksTable from "../components/home/BooksTable";
import BooksCard from "../components/home/BooksCard";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showType, setShowType] = useState("card");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5555/books");
      setBooks(res.data?.data ?? res.data ?? []);
    } catch (err) {
      console.error("Failed to fetch books:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this book?");
    if (!ok) return;

    try {
      await axios.delete(`http://localhost:5555/books/${id}`);
      setBooks((prev) =>
        prev.filter((b) => String(b._id ?? b.id) !== String(id))
      );
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed. Check console for details.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f1e8] py-10 px-6">
      {/* Title Section */}
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h1 className="text-4xl font-serif font-bold text-[#4b3d2c] drop-shadow">
          📚 My Personal Library
        </h1>
        <p className="mt-2 text-[#6b5a47] text-lg font-light tracking-wide">
          A cozy shelf of every story I’ve collected
        </p>
      </div>

      {/* Header Action Buttons */}
      <div className="max-w-6xl mx-auto flex items-center justify-between mb-10">
        <div className="flex gap-3">
          <button
            onClick={() => setShowType("table")}
            className={`px-4 py-2 rounded-full font-medium transition-all border ${
              showType === "table"
                ? "bg-[#4b3d2c] text-white border-[#4b3d2c]"
                : "bg-transparent text-[#4b3d2c] border-[#4b3d2c] hover:bg-[#4b3d2c] hover:text-white"
            }`}
          >
            Ledger View
          </button>

          <button
            onClick={() => setShowType("card")}
            className={`px-4 py-2 rounded-full font-medium transition-all border ${
              showType === "card"
                ? "bg-[#4b3d2c] text-white border-[#4b3d2c]"
                : "bg-transparent text-[#4b3d2c] border-[#4b3d2c] hover:bg-[#4b3d2c] hover:text-white"
            }`}
          >
            Shelf View
          </button>
        </div>

        <div className="flex gap-3">
          <Link
            to="/discover"
            className="px-4 py-2 rounded-full bg-[#d5c1a1] border border-[#ab936c] text-[#4b3d2c] hover:bg-[#c4ac87] shadow transition-all"
          >
            🔎 Book Recommender
          </Link>

          <Link
            to="/books/create"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4b3d2c] text-white hover:bg-[#3a2f21] shadow transition-all"
          >
            <MdOutlineAddBox className="text-2xl" />
            <span className="hidden sm:inline">Add a Book</span>
          </Link>
        </div>
      </div>

      {/* Shelf / Ledger Display */}
      <div className="max-w-6xl mx-auto">
        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner />
          </div>
        ) : books.length === 0 ? (
          <p className="text-center text-[#6b5a47] text-xl py-20">
            This shelf is waiting for its first story ✨
          </p>
        ) : showType === "table" ? (
          <BooksTable books={books} onDelete={handleDelete} />
        ) : (
          <BooksCard books={books} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
};

export default Home;
