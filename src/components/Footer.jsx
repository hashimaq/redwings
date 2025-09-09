// src/components/Footer.jsx
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-black via-red-900 to-red-700 text-white py-8 mt-auto shadow-inner">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-6 space-y-4 md:space-y-0">
        {/* Left Side */}
        <p className="text-sm md:text-base text-center md:text-left">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold text-yellow-400">Red Wings</span>. All
          Rights Reserved.
        </p>

        {/* Middle */}
        <p className="text-sm md:text-base text-center md:text-left">
          Created by{" "}
          <span className="font-bold text-yellow-400">Hashim Qureshi</span>
        </p>

        {/* Right Side - Social Links */}
        <div className="flex space-x-4">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="bg-white/20 p-3 rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <FaFacebookF size={18} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="bg-white/20 p-3 rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="bg-white/20 p-3 rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <FaTwitter size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
