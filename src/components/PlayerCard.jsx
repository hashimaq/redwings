// src/components/PlayerCard.jsx
import React, { useState } from "react";

const PlayerCard = ({ player }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* Card showing only Name + Jersey */}
      <div
        className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center cursor-pointer hover:scale-105 transition-transform duration-300"
        onClick={() => setShowModal(true)}
      >
        <h3 className="text-xl font-bold text-red-700">{player.name}</h3>
        <span className="bg-red-700 text-white px-3 py-1 rounded-full mt-2 font-semibold text-sm">
          #{player.jersey}
        </span>
      </div>

      {/* Modal showing full details */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative shadow-xl">
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-gray-700 text-lg font-bold"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>

            {/* Player Image */}
            <img
              src={player.img}
              alt={player.name}
              className="w-40 h-40 mx-auto rounded-full object-cover border-4 border-red-700"
            />

            {/* Player Details */}
            <h2 className="text-2xl font-bold text-red-700 text-center mt-4">{player.name}</h2>
            <p className="text-gray-700 mt-2 font-semibold text-center">{player.role}</p>
            {player.battingStyle && <p className="text-gray-600 text-center">Batting: {player.battingStyle}</p>}
            {player.bowlingStyle && <p className="text-gray-600 text-center">Bowling: {player.bowlingStyle}</p>}

            {/* Captain / Vice-Captain */}
            <div className="mt-2 flex justify-center space-x-2">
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

            {/* Highlights */}
            <ul className="list-disc list-inside mt-3 text-gray-700">
              {player.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default PlayerCard;
