// src/pages/Records.jsx
import React from "react";

import hashimImg from "../assets/players/hashim.png";
import ahmadImg from "../assets/players/ahmad.png";
import farhanImg from "../assets/players/farhan.png";
import hamzaImg from "../assets/players/hamza.png";
import baigImg from "../assets/players/baig.png";

const bestPlayers = [
  { name: "Hashim Ahmad", role: "Best Batsman", img: hashimImg },
  { name: "Ahmad Akram", role: "Best Bowler", img: ahmadImg },
  { name: "Farhan Kharl", role: "Best Spinner", img: farhanImg },
  { name: "Hamza Intezar", role: "Best Fielder", img: hamzaImg },
  { name: "Ahmad Baig", role: "Best All-Rounder", img: baigImg },
];

const topRuns = [
  { name: "HASHIM", runs: 934 },
  { name: "AR", runs: 845 },
  { name: "AMAN", runs: 609 },
  { name: "AHMAD BAIG", runs: 532 },
  { name: "USAMA", runs: 388 },
];

const topWickets = [
  { name: "HAMZA", wkts: 38 },
  { name: "AHMAD BAIG", wkts: 35 },
  { name: "A.AKRAM", wkts: 33 },
  { name: "HANZLA", wkts: 23 },
  { name: "ADNAN", wkts: 22 },
  { name: "FARHAN", wkts: 21 },
];

const topCatches = [
  { name: "HASHIM", catches: 31 },
  { name: "AMAN", catches: 29 },
  { name: "AR & HAMZA", catches: 23 },
  { name: "NOMI", catches: 14 },
  { name: "AHMAD BAIG", catches: 12 },
];

const Records = () => {
  return (
     <div className="min-h-screen bg-gradient-to-br from-[#8B0000] via-[#330000] to-[#111111] py-12 px-4 mt-20">
      <div className="container mx-auto max-w-6xl">

        {/* Main Heading */}
        <h1 className="text-5xl font-extrabold text-center text-white mb-16 drop-shadow-lg tracking-wide">
          #WeAreRedWingz
        </h1>

        {/* Best Players */}
        <h2 className="text-4xl font-bold text-center text-yellow-300 mb-10 drop-shadow-md">
          Best Players of Red Wings
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-20">
          {bestPlayers.map((player, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 flex flex-col items-center transition-transform transform hover:scale-105"
            >
              <img
                src={player.img}
                alt={player.name}
                className="w-24 h-24 object-cover rounded-full mb-4 border-4 border-red-700"
              />
              <h3 className="text-lg font-bold text-red-700 text-center">{player.name}</h3>
              <p className="text-gray-600 text-sm mt-1">{player.role}</p>
            </div>
          ))}
        </div>

        {/* Top Run Scorers */}
        <h2 className="text-3xl font-bold text-yellow-300 mb-6 text-center">
          TOP 5 HIGHEST RUN SCORER OF REDWINGS
        </h2>
        <div className="overflow-x-auto mb-16">
          <table className="min-w-full bg-white rounded-2xl shadow-lg overflow-hidden">
            <thead className="bg-gradient-to-r from-red-800 to-red-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Runs</th>
              </tr>
            </thead>
            <tbody>
              {topRuns.map((player, idx) => (
                <tr key={idx} className="border-b hover:bg-red-50">
                  <td className="py-3 px-4 font-semibold">{player.name}</td>
                  <td className="py-3 px-4">{player.runs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Wicket Takers */}
        <h2 className="text-3xl font-bold text-yellow-300 mb-6 text-center">
          TOP 6 HIGHEST WKT TAKERS OF REDWINGS
        </h2>
        <div className="overflow-x-auto mb-16">
          <table className="min-w-full bg-white rounded-2xl shadow-lg overflow-hidden">
            <thead className="bg-gradient-to-r from-red-800 to-red-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Wickets</th>
              </tr>
            </thead>
            <tbody>
              {topWickets.map((player, idx) => (
                <tr key={idx} className="border-b hover:bg-red-50">
                  <td className="py-3 px-4 font-semibold">{player.name}</td>
                  <td className="py-3 px-4">{player.wkts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Most Catch Takers */}
        <h2 className="text-3xl font-bold text-yellow-300 mb-6 text-center">
          MOST CATCH TAKERS OF REDWINGS
        </h2>
        <div className="flex justify-center">
          <div className="overflow-x-auto w-full md:w-1/2">
            <table className="min-w-full bg-white rounded-2xl shadow-lg overflow-hidden">
              <thead className="bg-gradient-to-r from-red-800 to-red-600 text-white">
                <tr>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Catches</th>
                </tr>
              </thead>
              <tbody>
                {topCatches.map((player, idx) => (
                  <tr key={idx} className="border-b hover:bg-red-50">
                    <td className="py-3 px-4 font-semibold">{player.name}</td>
                    <td className="py-3 px-4">{player.catches}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Records;
