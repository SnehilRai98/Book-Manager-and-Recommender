import React from "react";
import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";

const BooksTable = ({ books = [], onDelete }) => {
  return (
    <div className="overflow-x-auto bg-[#fffaf3] border border-[#d5c1a1] rounded-3xl shadow-md font-serif">
      <table className="min-w-full">
        <thead>
          <tr className="bg-[#e8dcc5] text-[#4b3d2c]">
            <th className="px-5 py-4 text-left text-sm font-semibold tracking-wide">
              Title
            </th>
            <th className="px-5 py-4 text-left text-sm font-semibold tracking-wide hidden sm:table-cell">
              Author
            </th>
            <th className="px-5 py-4 text-left text-sm font-semibold tracking-wide">
              Category
            </th>
            <th className="px-5 py-4 text-right text-sm font-semibold tracking-wide">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => {
            const id = book._id ?? book.id;

            return (
              <tr
                key={id}
                className="border-b border-[#e9ddc9] hover:bg-[#f3ead9] transition"
              >
                {/* Title + subtitle */}
                <td className="px-5 py-4 align-top">
                  <div className="text-[16px] font-bold text-[#4b3d2c]">
                    {book.title ?? "Untitled"}
                  </div>
                  <div className="text-[12px] text-[#8a7860] italic">
                    {book.subtitle ?? ""}
                  </div>
                </td>

                {/* Author */}
                <td className="px-5 py-4 align-top hidden sm:table-cell">
                  <div className="text-[15px] text-[#6b5a47]">
                    {book.author ?? "—"}
                  </div>
                </td>

                {/* Category */}
                <td className="px-5 py-4 align-top">
                  <span className="inline-block text-xs px-3 py-1 rounded-full bg-[#e8dcc5] text-[#4b3d2c] shadow-inner">
                    {book.category ?? "General"}
                  </span>
                </td>

                {/* Action buttons */}
                <td className="px-5 py-4 align-top">
                  <div className="flex justify-end items-center gap-2">
                    {/* Details */}
                    <Link
                      to={`/books/details/${id}`}
                      aria-label="View details"
                      className="px-3 py-2 text-xs rounded-full bg-[#e8dcc5] text-[#4b3d2c] hover:bg-[#d8c4a3] transition shadow flex items-center gap-1"
                    >
                      <BsInfoCircle className="text-sm" />
                      <span className="hidden sm:inline">Details</span>
                    </Link>

                    {/* Edit */}
                    <Link
                      to={`/books/edit/${id}`}
                      aria-label="Edit"
                      className="px-3 py-2 text-xs rounded-full bg-[#cbb28b] text-[#3a2f21] hover:bg-[#b89f79] transition shadow flex items-center gap-1"
                    >
                      <AiOutlineEdit className="text-sm" />
                      <span className="hidden sm:inline">Edit</span>
                    </Link>

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => onDelete?.(id)}
                      aria-label="Delete"
                      className="px-3 py-2 text-xs rounded-full bg-[#a33131] text-white hover:bg-[#8b2727] transition shadow flex items-center gap-1"
                    >
                      <MdOutlineDelete className="text-sm" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default BooksTable;
