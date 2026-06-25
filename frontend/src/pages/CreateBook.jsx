import React, { useState } from "react";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

const CATEGORIES = ["Fiction", "Non-Fiction", "Self-Help", "Technology", "History", "Psychology", "Science", "Biography", "General"];

const CreateBook = () => {
  const [title,       setTitle]       = useState("");
  const [author,      setAuthor]      = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [category,    setCategory]    = useState("General");
  const [description, setDescription] = useState("");
  const [pages,       setPages]       = useState("");
  const [loading,     setLoading]     = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const handleSaveBook = () => {
    const data = { title, author, publishYear: Number(publishYear), category, description, pages: pages ? Number(pages) : null };
    setLoading(true);
    axios
      .post("http://localhost:5555/books", data)
      .then(() => {
        enqueueSnackbar("Book added to your library 📚", { variant: "success" });
        navigate("/");
      })
      .catch((err) => {
          const msg = err?.response?.data?.message || "Failed to add book";
          enqueueSnackbar(msg, { variant: "error" });
          console.error("Create error:", err?.response?.data || err.message);
        })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-[#f7f1e8] py-10 px-6 font-serif">
      <BackButton />
      <h1 className="text-4xl font-bold text-center text-[#4b3d2c] mb-8 drop-shadow">
        ✍️ Add a New Book
      </h1>

      {loading ? (
        <div className="flex justify-center py-10"><Spinner /></div>
      ) : (
        <div className="max-w-xl mx-auto bg-[#fffaf3] border border-[#d5c1a1] rounded-2xl shadow-md p-8">
          <p className="text-[#6b5a47] text-center mb-6 italic">
            "Every story deserves a place on the shelf."
          </p>

          {[
            { label: "Title",          value: title,       setter: setTitle,       placeholder: "e.g., The Alchemist",  type: "text" },
            { label: "Author",         value: author,      setter: setAuthor,      placeholder: "e.g., Paulo Coelho",   type: "text" },
            { label: "Published Year", value: publishYear, setter: setPublishYear, placeholder: "e.g., 1988",           type: "number" },
            { label: "Pages",          value: pages,       setter: setPages,       placeholder: "e.g., 208",            type: "number" },
          ].map(({ label, value, setter, placeholder, type }) => (
            <div key={label} className="mb-5">
              <label className="block mb-1 text-[#4b3d2c] font-semibold">{label}</label>
              <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={(e) => setter(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-[#fdf8ee] border border-[#c9b79a] focus:outline-none focus:ring-2 focus:ring-[#b59b78] text-[#4b3d2c]"
              />
            </div>
          ))}

          {/* Category dropdown */}
          <div className="mb-5">
            <label className="block mb-1 text-[#4b3d2c] font-semibold">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-[#fdf8ee] border border-[#c9b79a] focus:outline-none focus:ring-2 focus:ring-[#b59b78] text-[#4b3d2c]"
            >
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block mb-1 text-[#4b3d2c] font-semibold">Description <span className="text-[#8a7860] font-normal">(helps with recommendations)</span></label>
            <textarea
              value={description}
              placeholder="What is this book about?"
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 rounded-md bg-[#fdf8ee] border border-[#c9b79a] focus:outline-none focus:ring-2 focus:ring-[#b59b78] text-[#4b3d2c] resize-none"
            />
          </div>

          <button
            onClick={handleSaveBook}
            className="w-full py-3 rounded-full font-semibold bg-[#4b3d2c] text-white hover:bg-[#3a2f21] shadow-md transition-all"
          >
            Save to Library
          </button>
        </div>
      )}
    </div>
  );
};

export default CreateBook;
