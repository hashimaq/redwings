// src/pages/Captains.jsx
import React from "react";
import captains from "../data/captains";

const Captains = () => {
  return (
   <div className="min-h-screen bg-gradient-to-br from-[#8B0000] via-[#330000] to-[#111111] py-12 px-4 mt-20">
      <div className="container mx-auto">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 text-center mb-12 uppercase tracking-wide drop-shadow-lg mt-20">
          Red Wings Captains
        </h1>

        {/* Grid of Captains */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {captains.map((player) => (
            <div
              key={player.id}
              className="bg-[#1C1C1C] rounded-xl shadow-lg hover:shadow-2xl transition duration-300 p-6 flex flex-col md:flex-row items-center md:space-x-6"
            >
              {/* Player Image */}
              <img
                src={player.img}
                alt={player.name}
                className="w-36 h-36 rounded-full object-cover border-4 border-yellow-400 mb-4 md:mb-0"
              />

              {/* Player Details */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-yellow-400 drop-shadow-md">
                  {player.name}
                </h2>
                <p className="text-gray-200 font-semibold">{player.role}</p>
                <p className="text-gray-300 font-medium">Era: {player.era}</p>
                {player.battingStyle && (
                  <p className="text-gray-400">Batting: {player.battingStyle}</p>
                )}
                {player.bowlingStyle && (
                  <p className="text-gray-400">Bowling: {player.bowlingStyle}</p>
                )}

                {/* Captain / Vice-Captain Badge */}
                <div className="mt-3 flex justify-center md:justify-start space-x-2">
                  {player.captain && (
                    <span className="bg-yellow-400 text-red-900 px-3 py-1 rounded-full text-xs font-bold uppercase shadow">
                      Captain
                    </span>
                  )}
                  {player.viceCaptain && (
                    <span className="bg-gray-300 text-gray-800 px-3 py-1 rounded-full text-xs font-bold uppercase shadow">
                      Vice-Captain
                    </span>
                  )}
                </div>

                {/* Highlights / Achievements */}
                <h3 className="mt-5 font-semibold text-yellow-400 text-lg">
                  Achievements & History:
                </h3>
                <ul className="list-disc list-inside mt-2 text-gray-300 space-y-1">
                  {player.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Captains;
