// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/gallery/redwings.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-red-800 via-red-600 to-red-500 text-white shadow-lg">
      <div className="container mx-auto flex flex-wrap items-center justify-between p-4 md:px-8">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="Red Wings Logo"
            className="w-12 h-12 md:w-14 md:h-14 rounded-full shadow-md"
          />
          <span className="font-extrabold text-xl md:text-2xl tracking-wide">Red Wings</span>
        </div>

        {/* Hamburger button for mobile */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          )}
        </button>

        {/* Navigation Links */}
        <div
          className={`w-full md:flex md:items-center md:w-auto ${
            isOpen ? "block" : "hidden"
          } mt-4 md:mt-0`}
        >
          <div className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 text-center md:text-left">
            <Link to="/" className="hover:text-gray-200 font-semibold transition-all duration-300" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/squad" className="hover:text-gray-200 font-semibold transition-all duration-300" onClick={() => setIsOpen(false)}>Squad</Link>
            <Link to="/captains" className="hover:text-gray-200 font-semibold transition-all duration-300" onClick={() => setIsOpen(false)}>Captains</Link>
            <Link to="/journey" className="hover:text-gray-200 font-semibold transition-all duration-300" onClick={() => setIsOpen(false)}>Journey</Link>
            <Link to="/records" className="hover:text-gray-200 font-semibold transition-all duration-300" onClick={() => setIsOpen(false)}>Records</Link>
            <Link to="/gallery" className="hover:text-gray-200 font-semibold transition-all duration-300" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link to="/contact" className="hover:text-gray-200 font-semibold transition-all duration-300" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
