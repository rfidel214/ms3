import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="w-full h-[80px] bg-white flex items-center justify-between px-[16px] md:px-[32px]">
      {/* Logo */}
      <div className="flex flex-col overflow-hidden">
        <h1 className="font-semibold text-2xl text-[#1E1E1E] leading-tight">
          mindstream
        </h1>
        <span className="text-[10px] text-[#5A6371] leading-none overflow-hidden h-0 md:h-auto whitespace-nowrap">
          digital delivery of beautiful ideas
        </span>
      </div>

      {/* Hamburger Menu */}
      <button
        className="flex flex-col items-end gap-[6px] p-2"
        aria-label="Open menu"
      >
        <span className="block w-[60px] h-[3px] bg-[#1E1E1E] rounded-full opacity-80" />
        <span className="block w-[31px] h-[3px] bg-[#1E1E1E] rounded-full opacity-80" />
      </button>
    </nav>
  );
};

export default Navbar;
