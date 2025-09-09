// src/pages/Journey.jsx
import React, { useState } from "react";

// Import 24 match images
import m1 from "../assets/journey/m1.jpg";
import m2 from "../assets/journey/m2.jpg";
import m3 from "../assets/journey/m3.jpg";
import m4 from "../assets/journey/m4.jpg";
import m5 from "../assets/journey/m5.jpg";
import m6 from "../assets/journey/m6.jpg";
import m7 from "../assets/journey/m7.jpg";
import m8 from "../assets/journey/m8.jpg";
import m9 from "../assets/journey/m9.jpg";
import m10 from "../assets/journey/m10.jpg";
import m11 from "../assets/journey/m11.jpg";
import m12 from "../assets/journey/m12.jpg";
import m13 from "../assets/journey/m13.jpg";
import m14 from "../assets/journey/m14.jpg";
import m15 from "../assets/journey/m15.jpg";
import m16 from "../assets/journey/m16.jpg";
import m17 from "../assets/journey/m17.jpg";
import m18 from "../assets/journey/m18.jpg";
import m19 from "../assets/journey/m19.jpg";
import m20 from "../assets/journey/m20.jpg";
import m21 from "../assets/journey/m21.jpg";
import m22 from "../assets/journey/m22.jpg";
import m23 from "../assets/journey/m23.jpg";
import m24 from "../assets/journey/m24.jpg";

const matches = [
  { id: 1, thumbnail: m1, fullImg: m1 },
  { id: 2, thumbnail: m2, fullImg: m2 },
  { id: 3, thumbnail: m3, fullImg: m3 },
  { id: 4, thumbnail: m4, fullImg: m4 },
  { id: 5, thumbnail: m5, fullImg: m5 },
  { id: 6, thumbnail: m6, fullImg: m6 },
  { id: 7, thumbnail: m7, fullImg: m7 },
  { id: 8, thumbnail: m8, fullImg: m8 },
  { id: 9, thumbnail: m9, fullImg: m9 },
  { id: 10, thumbnail: m10, fullImg: m10 },
  { id: 11, thumbnail: m11, fullImg: m11 },
  { id: 12, thumbnail: m12, fullImg: m12 },
  { id: 13, thumbnail: m13, fullImg: m13 },
  { id: 14, thumbnail: m14, fullImg: m14 },
  { id: 15, thumbnail: m15, fullImg: m15 },
  { id: 16, thumbnail: m16, fullImg: m16 },
  { id: 17, thumbnail: m17, fullImg: m17 },
  { id: 18, thumbnail: m18, fullImg: m18 },
  { id: 19, thumbnail: m19, fullImg: m19 },
  { id: 20, thumbnail: m20, fullImg: m20 },
  { id: 21, thumbnail: m21, fullImg: m21 },
  { id: 22, thumbnail: m22, fullImg: m22 },
  { id: 23, thumbnail: m23, fullImg: m23 },
  { id: 24, thumbnail: m24, fullImg: m24 },
];

const Journey = () => {
  const [selectedMatch, setSelectedMatch] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8B0000] via-[#330000] to-[#111111] py-12 px-4 mt-20">
      <div className="container mx-auto">
        {/* Intro */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-yellow-300 mb-6 drop-shadow-lg mt-20">
          The Journey of Red Wings
        </h1>

        <p className="text-gray-200 text-lg md:text-xl mb-10 text-center max-w-4xl mx-auto opacity-90">
          Red Wings is Muridke's most popular hard ball cricket team. Alongside the outdoor squad,
          it also boasts a strong indoor cricket team. Known for dedication, talent, and teamwork,
          Red Wings has consistently demonstrated sportsmanship and passion for the game.
        </p>

        {/* First Match */}
        <h2 className="text-3xl font-bold text-red-500 mb-4 text-center">
          The First Ever Match – January 2019
        </h2>
        <p className="text-gray-200 text-lg mb-10 max-w-3xl mx-auto text-center opacity-90">
          Led by Hashim Ahmad, the first Red Wings match saw Aman hitting a sensational first-ball six. 
          Ahmad Akram and Mujahid Saleem took key wickets, while AbdulRehman and Hashim formed a solid partnership 
          that guided the team to victory. This historic win boosted team confidence and laid the foundation 
          for a successful squad.
        </p>

        {/* Matches Grid */}
        <h2 className="text-3xl font-bold text-yellow-300 mb-8 text-center">
          Memorable Matches
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {matches.map((match) => (
            <div
              key={match.id}
              className="bg-black border border-yellow-400 rounded-2xl shadow-lg hover:shadow-yellow-500/50 overflow-hidden cursor-pointer transition-transform transform hover:scale-105"
              onClick={() => setSelectedMatch(match)}
            >
              <img
                src={match.thumbnail}
                alt={`Match ${match.id} Scorecard`}
                className="w-full h-48 object-cover"
              />
              <p className="text-yellow-300 font-semibold text-center py-3">
                Match {match.id} Scorecard
              </p>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedMatch && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedMatch(null)}
          >
            <div
              className="bg-black border-2 border-yellow-400 rounded-xl p-4 max-w-3xl max-h-[90vh] overflow-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-2 right-3 text-red-500 font-bold text-3xl hover:text-yellow-400"
                onClick={() => setSelectedMatch(null)}
              >
                ×
              </button>
              <img
                src={selectedMatch.fullImg}
                alt={`Match ${selectedMatch.id} Scorecard`}
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Journey;
