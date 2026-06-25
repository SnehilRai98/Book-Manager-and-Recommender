import React from "react";
import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";

const BooksCard = ({ books = [], onDelete }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {books.map((book) => {
        const id = book._id ?? book.id;

        return (
          <article
            key={id}
            aria-labelledby={`book-title-${id}`}
            className="bg-[#fffaf3] border border-[#d5c1a1] rounded-3xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col font-serif"
          >
            {/* Title + author */}
            <h2
              id={`book-title-${id}`}
              className="text-2xl font-bold text-[#4b3d2c] mb-1 leading-tight"
            >
              {book.title ?? "Untitled"}
            </h2>

            <p className="text-lg text-[#6b5a47] mb-3">
              {book.author ?? "Unknown"}
            </p>

            {/* Description preview */}
            <p className="text-[#8a7860] text-[15px] leading-relaxed line-clamp-3 mb-5 italic">
            </p>

            {/* Metadata */}
            <div className="mt-auto mb-6 flex items-center gap-2">
              <span className="text-xs px-3 py-1 rounded-full bg-[#e8dcc5] text-[#4b3d2c] shadow-inner">
                {book.category ?? "General"}
              </span>
              {book.pages && (
                <span className="ml-auto text-sm text-[#8a7860]">
                  {book.pages} pages
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link
                to={`/books/details/${id}`}
                title="View details"
                className="inline-flex items-center gap-2 flex-1 justify-center px-4 py-2 rounded-full bg-[#e8dcc5] text-[#4b3d2c] hover:bg-[#d8c4a3] transition-all shadow"
              >
                <BsInfoCircle />
                <span className="text-sm">Details</span>
              </Link>

              <Link
                to={`/books/edit/${id}`}
                title="Edit"
                className="inline-flex items-center gap-2 flex-1 justify-center px-4 py-2 rounded-full bg-[#cbb28b] text-[#3a2f21] hover:bg-[#b89f79] transition-all shadow"
              >
                <AiOutlineEdit />
                <span className="text-sm">Edit</span>
              </Link>

              <button
                type="button"
                onClick={() => onDelete?.(id)}
                title={`Delete ${book.title ?? ""}`}
                className="inline-flex items-center gap-2 flex-1 justify-center px-4 py-2 rounded-full bg-[#a33131] text-white hover:bg-[#8b2727] transition-all shadow"
              >
                <MdOutlineDelete />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default BooksCard;
