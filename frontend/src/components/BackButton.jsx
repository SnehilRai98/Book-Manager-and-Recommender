import React from "react";
import { Link } from "react-router-dom";
import { BsArrowLeft } from "react-icons/bs";

const BackButton = ({ destination = "/" }) => {
  return (
    <Link
      to={destination}
      className="inline-flex items-center gap-2 font-serif text-[#4b3d2c] bg-[#e8dcc5] px-4 py-2 rounded-full shadow hover:bg-[#d8c4a3] transition-all"
    >
      <BsArrowLeft className="text-xl" />
      <span className="hidden sm:block">Back</span>
    </Link>
  );
};

export default BackButton;
