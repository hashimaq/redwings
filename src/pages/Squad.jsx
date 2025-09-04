// src/pages/Squad.jsx
import React from "react";
import players from "../data/players";
import PlayerCard from "../components/PlayerCard";

const Squad = () => {
  return (
    <div className="min-h-screen bg-red-50 py-12 px-4 md:px-8">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-red-700 mb-12">
        Red Wings Squad
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
};

export default Squad;
