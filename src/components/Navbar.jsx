// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/gallery/redwings.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/squad", label: "Squad" },
    { path: "/captains", label: "Captains" },
    { path: "/journey", label: "Journey" },
    { path: "/records", label: "Records" },
    { path: "/memories", label: "Memories" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-black via-red-900 to-red-700 text-white shadow-2xl fixed w-full z-50">
      <div className="container mx-auto flex flex-wrap items-center justify-between p-4 md:px-8">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="Red Wings Logo"
            className="w-12 h-12 md:w-14 md:h-14 rounded-full shadow-lg border-2 border-yellow-400"
          />
          <span className="font-extrabold text-xl md:text-2xl tracking-wide uppercase text-yellow-400 drop-shadow-lg">
            Red Wings
          </span>
        </div>

        {/* Hamburger button for mobile */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

        {/* Navigation Links */}
        <div
          className={`w-full md:flex md:items-center md:w-auto transition-all duration-300 ${
            isOpen ? "block" : "hidden"
          } mt-4 md:mt-0`}
        >
          <div className="flex flex-col md:flex-row md:space-x-8 space-y-3 md:space-y-0 text-center md:text-left">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className="relative font-semibold text-white transition-all duration-300 group hover:text-yellow-400"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
