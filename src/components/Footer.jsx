// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-red-700 text-white py-6 mt-auto">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <p className="text-center md:text-left">
          &copy; {new Date().getFullYear()} Red Wings. All Rights Reserved.
        </p>
        <p className="text-center md:text-left mt-2 md:mt-0">
          Created by <span className="font-semibold">Hashim Qureshi</span>
        </p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-gray-300">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gray-300">Instagram</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-gray-300">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
