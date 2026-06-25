import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle, BiShow } from "react-icons/bi";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";
import BookModal from "./BookModal";

const BookSingleCard = ({ book = {}, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const id = book._id ?? book.id ?? "";

  return (
    <div className="bg-[#fffaf3] border border-[#d5c1a1] rounded-3xl px-6 py-5 m-4 shadow-md hover:shadow-xl transition-all font-serif relative">
      {/* Year badge */}
      <span className="absolute top-4 right-5 px-3 py-1 rounded-full bg-[#e8dcc5] text-[#4b3d2c] text-xs font-semibold shadow-inner">
        {book.publishYear ?? "—"}
      </span>

      {/* ID */}
      <div className="mb-2 text-[11px] text-[#8a7860] break-all">{id}</div>

      {/* Title + icon */}
      <div className="flex items-center gap-3 mb-2">
        <PiBookOpenTextLight className="text-3xl text-[#4b3d2c]" />
        <h2 className="text-xl font-bold text-[#4b3d2c] leading-tight">
          {book.title ?? "Untitled"}
        </h2>
      </div>

      {/* Author */}
      <div className="flex items-center gap-2 mb-4 text-sm text-[#6b5a47]">
        <BiUserCircle className="text-2xl text-[#6b5a47]" />
        <span>{book.author ?? "Unknown"}</span>
      </div>

      {/* Optional description preview (if present) */}
      {(book.description || book.subtitle) && (
        <p className="text-[14px] text-[#8a7860] italic leading-relaxed mb-4 line-clamp-2">
          {book.description ?? book.subtitle}
        </p>
      )}

      {/* Actions row */}
      <div className="flex items-center gap-3 mt-3">
        {/* Preview modal */}
        <button
          type="button"
          aria-label="Open preview"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#e8dcc5] text-[#4b3d2c] text-xs font-semibold hover:bg-[#d8c4a3] transition-all shadow"
        >
          <BiShow className="text-base" />
          <span className="hidden sm:inline">Preview</span>
        </button>

        {/* Details */}
        <Link
          to={`/books/details/${id}`}
          aria-label="More details"
          className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#f0e3cc] text-[#4b3d2c] text-xs font-semibold hover:bg-[#e1cfad] transition-all shadow"
        >
          <BsInfoCircle className="text-base" />
          <span className="hidden sm:inline">Details</span>
        </Link>

        {/* Edit */}
        <Link
          to={`/books/edit/${id}`}
          aria-label="Edit book"
          className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#cbb28b] text-[#3a2f21] text-xs font-semibold hover:bg-[#b89f79] transition-all shadow"
        >
          <AiOutlineEdit className="text-base" />
          <span className="hidden sm:inline">Edit</span>
        </Link>

        {/* Delete */}
        {onDelete ? (
          <button
            type="button"
            onClick={() => onDelete(id)}
            aria-label="Delete book"
            className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#a33131] text-white text-xs font-semibold hover:bg-[#8b2727] transition-all shadow"
          >
            <MdOutlineDelete className="text-base" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        ) : (
          <Link
            to={`/books/delete/${id}`}
            aria-label="Delete book"
            className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#a33131] text-white text-xs font-semibold hover:bg-[#8b2727] transition-all shadow"
          >
            <MdOutlineDelete className="text-base" />
            <span className="hidden sm:inline">Delete</span>
          </Link>
        )}
      </div>

      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
