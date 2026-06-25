import React from "react";

const Spinner = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="w-10 h-10 border-4 border-[#d5c1a1] border-t-[#4b3d2c] rounded-full animate-spin"></div>
    </div>
  );
};

export default Spinner;
