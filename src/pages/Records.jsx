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
  { name: "Ahmad Baig", role: "Best All-Rounder", img: baigImg }
];
// Top 5 highest run scorers
const topRuns = [
  { name: "HASHIM", runs: 934 },
  { name: "AR", runs: 845 },
  { name: "AMAN", runs: 609 },
  { name: "AHMAD BAIG", runs: 532 },
  { name: "USAMA", runs: 388 }
];

// Top 6 highest wicket takers
const topWickets = [
  { name: "HAMZA", wkts: 38 },
  { name: "AHMAD BAIG", wkts: 35 },
  { name: "A.AKRAM", wkts: 33 },
  { name: "HANZLA", wkts: 23 },
  { name: "ADNAN", wkts: 22 },
  { name: "FARHAN", wkts: 21 }
];

const Records = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-red-100 py-10">
      <div className="container mx-auto px-4">

        {/* Best Players */}
        <h1 className="text-4xl font-bold text-red-700 text-center mb-8">
          Best Players of Red Wings
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 mb-12">
          {bestPlayers.map((player, idx) => (
            <div
              key={idx}
              className="bg-white shadow-lg rounded-xl p-4 flex flex-col items-center hover:scale-105 transition-transform duration-300"
            >
              <img
                src={player.img}
                alt={player.name}
                className="w-24 h-24 object-cover rounded-full mb-4 border-2 border-red-700"
              />
              <h2 className="text-xl font-semibold text-red-700">{player.name}</h2>
              <p className="text-gray-700 mt-1">{player.role}</p>
            </div>
          ))}
        </div>

        {/* Top Run Scorers */}
        <h2 className="text-3xl font-semibold text-red-600 mb-4">Top 5 Highest Run Scorers</h2>
        <div className="overflow-x-auto mb-10">
          <table className="min-w-full bg-white rounded-xl shadow-md">
            <thead className="bg-red-700 text-white">
              <tr>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Runs</th>
              </tr>
            </thead>
            <tbody>
              {topRuns.map((player, idx) => (
                <tr key={idx} className="border-b hover:bg-red-50">
                  <td className="py-2 px-4">{player.name}</td>
                  <td className="py-2 px-4">{player.runs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Wicket Takers */}
        <h2 className="text-3xl font-semibold text-red-600 mb-4">Top 6 Highest Wicket Takers</h2>
        <div className="overflow-x-auto mb-10">
          <table className="min-w-full bg-white rounded-xl shadow-md">
            <thead className="bg-red-700 text-white">
              <tr>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Wickets</th>
              </tr>
            </thead>
            <tbody>
              {topWickets.map((player, idx) => (
                <tr key={idx} className="border-b hover:bg-red-50">
                  <td className="py-2 px-4">{player.name}</td>
                  <td className="py-2 px-4">{player.wkts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Records;
