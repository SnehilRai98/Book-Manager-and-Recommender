import React, { useState, useEffect } from "react";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "notistack";

const CATEGORIES = ["Fiction", "Non-Fiction", "Self-Help", "Technology", "History", "Psychology", "Science", "Biography", "General"];

const EditBook = () => {
  const [title,       setTitle]       = useState("");
  const [author,      setAuthor]      = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [category,    setCategory]    = useState("General");
  const [description, setDescription] = useState("");
  const [pages,       setPages]       = useState("");
  const [loading,     setLoading]     = useState(true);

  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((res) => {
        setTitle(res.data.title);
        setAuthor(res.data.author);
        setPublishYear(res.data.publishYear);
        setCategory(res.data.category || "General");
        setDescription(res.data.description || "");
        setPages(res.data.pages || "");
      })
      .catch(() => enqueueSnackbar("Error fetching book data", { variant: "error" }))
      .finally(() => setLoading(false));
  }, [id]);

  const handleEditBook = () => {
    const data = { title, author, publishYear: Number(publishYear), category, description, pages: pages ? Number(pages) : null };
    setLoading(true);
    axios
      .put(`http://localhost:5555/books/${id}`, data)
      .then(() => {
        enqueueSnackbar("Book updated successfully ✨", { variant: "success" });
        navigate("/");
      })
      .catch((err) => {
          const msg = err?.response?.data?.message || "Error saving changes";
          enqueueSnackbar(msg, { variant: "error" });
          console.error("Update error:", err?.response?.data || err.message);
        })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-[#f7f1e8] py-10 px-6 font-serif">
      <BackButton />
      <h1 className="text-4xl font-bold text-center text-[#4b3d2c] mb-10 drop-shadow">
        ✍️ Edit Book Details
      </h1>

      {loading ? (
        <div className="flex justify-center py-10"><Spinner /></div>
      ) : (
        <div className="max-w-xl mx-auto bg-[#fffaf3] border border-[#d5c1a1] rounded-2xl shadow-md p-8">
          <p className="text-[#6b5a47] text-center mb-6 italic">
            "Polish the details — every good story deserves refinement."
          </p>

          {[
            { label: "Title",          value: title,       setter: setTitle,       type: "text" },
            { label: "Author",         value: author,      setter: setAuthor,      type: "text" },
            { label: "Published Year", value: publishYear, setter: setPublishYear, type: "number" },
            { label: "Pages",          value: pages,       setter: setPages,       type: "number" },
          ].map(({ label, value, setter, type }) => (
            <div key={label} className="mb-5">
              <label className="block mb-1 text-[#4b3d2c] font-semibold">{label}</label>
              <input
                type={type}
                value={value}
                onChange={(e) => setter(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-[#fdf8ee] border border-[#c9b79a] focus:outline-none focus:ring-2 focus:ring-[#b59b78] text-[#4b3d2c]"
              />
            </div>
          ))}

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

          <div className="mb-8">
            <label className="block mb-1 text-[#4b3d2c] font-semibold">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 rounded-md bg-[#fdf8ee] border border-[#c9b79a] focus:outline-none focus:ring-2 focus:ring-[#b59b78] text-[#4b3d2c] resize-none"
            />
          </div>

          <button
            onClick={handleEditBook}
            className="w-full py-3 rounded-full font-semibold bg-[#4b3d2c] text-white hover:bg-[#3a2f21] shadow-md transition-all"
          >
            Update Book
          </button>
        </div>
      )}
    </div>
  );
};

export default EditBook;
