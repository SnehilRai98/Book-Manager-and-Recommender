import React, { useEffect } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle } from "react-icons/bi";

const BookModal = ({ book = {}, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const title = book.title ?? "Untitled";
  const author = book.author ?? "Unknown author";
  const publishYear = book.publishYear ?? "—";
  const id = book._id ?? book.id ?? "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(ev) => ev.stopPropagation()}
        className="w-[600px] max-w-full max-h-[80vh] overflow-y-auto bg-[#fffaf3] border border-[#d5c1a1] rounded-3xl shadow-2xl p-8 relative font-serif"
      >
        {/* close button */}
        <button
          aria-label="Close modal"
          onClick={onClose}
          className="absolute right-6 top-6 text-[#4b3d2c] hover:text-[#2e2419] transition text-2xl"
        >
          <AiOutlineClose />
        </button>

        {/* badge & ID */}
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-[#e8dcc5] text-[#4b3d2c] text-sm font-medium shadow-inner">
            {publishYear}
          </span>
          <span className="text-xs text-[#8a7860] break-all">{id}</span>
        </div>

        {/* title */}
        <h2
          id="book-modal-title"
          className="flex items-center gap-2 text-3xl font-bold text-[#4b3d2c] mb-2 drop-shadow"
        >
          <PiBookOpenTextLight className="text-3xl text-[#4b3d2c]" />
          {title}
        </h2>

        {/* author */}
        <div className="flex items-center gap-2 text-lg text-[#6b5a47] mb-6">
          <BiUserCircle className="text-2xl text-[#6b5a47]" />
          {author}
        </div>

        {/* description */}
        <div className="text-[#6b5a47] leading-relaxed text-[17px]">
          {book.description ?? book.subtitle ?? (
            <span className="text-[#9c8b72] italic">
              No description provided.
            </span>
          )}
        </div>

        {/* footer */}
        <p className="mt-10 text-center text-sm text-[#8a7860] italic">
          Press <b>ESC</b> or click outside the card to close.
        </p>
      </div>
    </div>
  );
};

export default BookModal;
