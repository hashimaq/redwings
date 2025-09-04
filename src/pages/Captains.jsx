// src/pages/Captains.jsx
import React from "react";
import captains from "../data/captains";

const Captains = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-red-100 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-red-700 text-center mb-10">
          Red Wings Captains
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {captains.map(player => (
            <div
              key={player.id}
              className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row items-center md:space-x-6 hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Player Image */}
              <img
                src={player.img}
                alt={player.name}
                className="w-36 h-36 rounded-full object-cover border-4 border-red-700 mb-4 md:mb-0"
              />

              {/* Player Details */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-red-700">{player.name}</h2>
                <p className="text-gray-700 font-semibold">{player.role}</p>
                <p className="text-gray-600 font-medium">Era: {player.era}</p>
                {player.battingStyle && <p className="text-gray-600">Batting: {player.battingStyle}</p>}
                {player.bowlingStyle && <p className="text-gray-600">Bowling: {player.bowlingStyle}</p>}

                {/* Captain / Vice-Captain Badge */}
                <div className="mt-2 flex justify-center md:justify-start space-x-2">
                  {player.captain && (
                    <span className="bg-yellow-400 text-red-700 px-2 py-1 rounded-full text-xs font-bold">
                      Captain
                    </span>
                  )}
                  {player.viceCaptain && (
                    <span className="bg-gray-300 text-gray-800 px-2 py-1 rounded-full text-xs font-bold">
                      Vice-Captain
                    </span>
                  )}
                </div>

                {/* Highlights / Achievements */}
                <h3 className="mt-4 font-semibold text-red-700 text-lg">Achievements & History:</h3>
                <ul className="list-disc list-inside mt-2 text-gray-700">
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
