import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ showHomeButton = false }) => {
  const navigate = useNavigate();
  const scrollToSection = (id) => {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
    });
  }
};
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-300 bg-[#f5f5f5]/90 backdrop-blur-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-700 text-white font-bold w-10 h-10 flex items-center justify-center">
            SL
          </div>

          <div>
            <h1 className="
font-black
text-lg
md:text-xl
leading-none
">
              SpendLens
            </h1>

            <p className="text-[10px] tracking-[4px] text-gray-500 uppercase">
              by Credex
            </p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12 text-gray-700">
          <button
             onClick={() => scrollToSection("how-it-works")} className="hover:text-black">
             How it works
          </button>

          <button
            onClick={() => scrollToSection("sample-audit")}className="hover:text-black">
            Sample audit
          </button>

          <button
            onClick={() => scrollToSection("faq")} className="hover:text-black">
            FAQ
          </button>
        </nav>

        {/* Desktop Button */}
        {showHomeButton ? (
  <button
    onClick={() => {

  setOpen(false);

  navigate("/");
}}
    className="hidden md:block bg-black text-white px-6 py-3 rounded-md font-semibold"
  >
    ← Home
  </button>
) : (
  <button
    onClick={() => {

  setOpen(false);

  navigate("/audit");
}}
    className="hidden md:block bg-black text-white px-6 py-3 rounded-md font-semibold"
  >
    Run my audit →
  </button>
)}
        {/* Mobile Menu */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="
md:hidden
border-t
border-gray-300
bg-white
transition-all
duration-300
">

          <div className="flex flex-col p-6 gap-6">

            <button
             onClick={() => {setOpen(false);
             scrollToSection("how-it-works");}}>
             How it works
           </button>

            <button
             onClick={() => {setOpen(false);
             scrollToSection("sample-audit");}}>
             Sample audit
            </button>
            <button
             onClick={() => {setOpen(false);
            scrollToSection("faq");}}>
             FAQ
            </button>

            {showHomeButton ? (
  <button
    onClick={() => navigate("/")}
    className="bg-black text-white py-4 rounded-md font-semibold"
  >
    ← Home
  </button>
) : (
  <button
    onClick={() => navigate("/audit")}
    className="bg-black text-white py-4 rounded-md font-semibold"
  >
    Run my audit →
  </button>
)}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;