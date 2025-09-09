// src/pages/Squad.jsx
import React from "react";
import players from "../data/players";
import PlayerCard from "../components/PlayerCard";

const Squad = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8B0000] via-[#330000] to-[#111111] py-12 px-4 mt-20">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-yellow-400 mb-12 uppercase tracking-wide drop-shadow-lg mt-20">
        Red Wings Squad
      </h1>

      {/* Players Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {players.map((player) => {
          let displayName = player.name;

          if (player.name.toLowerCase().includes("abdulrehman")) {
            displayName = `${player.name} (VC)`;
          } else if (player.name.toLowerCase().includes("mujahid saleem")) {
            displayName = `${player.name} (C)`;
          }

          return (
            <PlayerCard
              key={player.id}
              player={{ ...player, name: displayName }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Squad;
