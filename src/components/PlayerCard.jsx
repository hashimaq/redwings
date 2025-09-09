// src/components/PlayerCard.jsx
import React, { useState } from "react";

const PlayerCard = ({ player }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Card */}
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer bg-[#1a1a1a] rounded-xl shadow-lg hover:shadow-2xl transition duration-300 p-4 flex flex-col items-center"
      >
        <img
          src={player.img}
          alt={player.name}
          className="w-28 h-28 object-cover rounded-full border-4 border-yellow-400 mb-4"
        />
        <h2 className="text-lg font-bold text-yellow-400">{player.name}</h2>
        <p className="text-sm text-gray-300">Jersey #{player.jersey}</p>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center p-4">
          <div className="bg-[#222] text-white rounded-xl shadow-2xl max-w-md w-full p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-yellow-400"
            >
              ✕
            </button>

            {/* Player Image */}
            <div className="flex flex-col items-center mb-4">
              <img
                src={player.img}
                alt={player.name}
                className="w-32 h-32 object-cover rounded-full border-4 border-yellow-400 shadow-lg mb-3"
              />
              <h2 className="text-2xl font-bold text-yellow-400">{player.name}</h2>
              <p className="text-gray-300">Jersey #{player.jersey}</p>
            </div>

            {/* Player Details */}
            <div className="space-y-2">
              {player.role && (
                <p className="text-gray-200">
                  <span className="font-semibold text-yellow-400">Role:</span> {player.role}
                </p>
              )}
              {player.battingStyle && (
                <p className="text-gray-200">
                  <span className="font-semibold text-yellow-400">Batting:</span>{" "}
                  {player.battingStyle}
                </p>
              )}
              {player.bowlingStyle && (
                <p className="text-gray-200">
                  <span className="font-semibold text-yellow-400">Bowling:</span>{" "}
                  {player.bowlingStyle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PlayerCard;
