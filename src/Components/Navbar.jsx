import React from "react";

const Navbar = () => {
  return (
    <div className="bg-gradient-to-r from-[#7B5E7B] to-[#9c589c] shadow-lg">
      <div className="flex justify-center items-center gap-3 p-2">
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-white drop-shadow-sm transition-all duration-300 hover:scale-105 cursor-pointer">
          iNote
        </h1>
        <span className="material-symbols-outlined text-white text-3xl mt-1 transition-transform duration-300 hover:rotate-12">
          assignment
        </span>
      </div>
    </div>
  );
};

export default Navbar;
