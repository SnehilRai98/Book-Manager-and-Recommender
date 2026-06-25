import React, { useState } from "react";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "notistack";

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5555/books/${id}`)
      .then(() => {
        setLoading(false);
        enqueueSnackbar("Book removed from your library 📕", {
          variant: "success",
        });
        navigate("/");
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar("Failed to delete book", { variant: "error" });
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen bg-[#f7f1e8] py-10 px-6 font-serif">
      <BackButton />

      <h1 className="text-4xl font-bold text-center text-[#4b3d2c] mb-10 drop-shadow">
        ❌ Remove Book
      </h1>

      {loading && (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      )}

      {!loading && (
        <div className="max-w-xl mx-auto bg-[#fffaf3] border border-[#d5c1a1] rounded-2xl shadow-md p-10 text-center">
          <p className="text-[#6b5a47] text-lg leading-relaxed mb-8">
            Are you sure you want to remove this book from your collection? This
            action cannot be undone.
          </p>

          <button
            onClick={handleDeleteBook}
            className="w-full py-3 rounded-full font-semibold bg-[#a33131] text-white hover:bg-[#8b2727] shadow-md transition-all"
          >
            Yes, Remove from Library
          </button>
        </div>
      )}
    </div>
  );
};

export default DeleteBook;
