// src/pages/Home.jsx
import React from "react";
import logo from "../assets/gallery/redwings.jpg";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#8B0000] via-[#330000] to-[#111111] flex flex-col items-center justify-center text-white px-4 mt-20">
      {/* Logo */}
      <img
        src={logo}
        alt="Red Wings Logo"
        className="w-40 h-40 md:w-56 md:h-56 mb-8 rounded-full shadow-2xl border-4 border-yellow-400"
      />

      {/* Welcome Text */}
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-center tracking-wide drop-shadow-lg text-yellow-400 uppercase">
        Welcome to Red Wings
      </h1>
      <p className="text-lg md:text-2xl text-center max-w-xl drop-shadow-md text-gray-200 leading-relaxed">
        Discover the legacy, champions, and memorable moments of the Red Wings cricket team.
      </p>
    </div>
  );
};

export default Home;
