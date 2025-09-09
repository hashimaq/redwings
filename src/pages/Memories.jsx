import React, { useState } from "react";
import players from "../data/players";
import memories from "../data/memories";
import teamMedia from "../data/teamMedia";

const Memories = () => {
  const [openPlayer, setOpenPlayer] = useState(null);
  const [playerPhotoIndex, setPlayerPhotoIndex] = useState(0);
  const [openTeamIndex, setOpenTeamIndex] = useState(null);

  // Player modal
  const openPlayerModal = (player) => {
    setOpenPlayer(player);
    setPlayerPhotoIndex(0);
  };
  const closePlayerModal = () => setOpenPlayer(null);
  const nextPlayerPhoto = () => {
    if (!openPlayer) return;
    const arr = memories[openPlayer.id]?.photos || [];
    setPlayerPhotoIndex((i) => (i + 1) % arr.length);
  };
  const prevPlayerPhoto = () => {
    if (!openPlayer) return;
    const arr = memories[openPlayer.id]?.photos || [];
    setPlayerPhotoIndex((i) => (i - 1 + arr.length) % arr.length);
  };

  // Team modal
  const openTeamModal = (idx) => setOpenTeamIndex(idx);
  const closeTeamModal = () => setOpenTeamIndex(null);
  const nextTeam = () => setOpenTeamIndex((i) => (i + 1) % teamMedia.length);
  const prevTeam = () => setOpenTeamIndex((i) => (i - 1 + teamMedia.length) % teamMedia.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8B0000] via-[#330000] to-[#111111] py-12 px-4 mt-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-yellow-400 mb-10 uppercase tracking-wide">
          Memories
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Player Memories */}
          <div className="bg-[#111] rounded-2xl shadow-2xl border border-yellow-400/10 p-6">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">Player Memories</h2>
            <div className="divide-y divide-gray-800">
              {players.map((p) => (
                <button
                  key={p.id}
                  onClick={() => openPlayerModal(p)}
                  className="w-full text-left py-3 flex items-center gap-4 hover:bg-[#161616] px-3 rounded-lg transition"
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-yellow-400"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-semibold">{p.name}</span>
                      <span className="text-yellow-400 font-bold">#{p.jersey}</span>
                    </div>
                    <p className="text-gray-300 text-sm mt-1">{p.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Team Memories */}
          <div className="bg-[#111] rounded-2xl shadow-2xl border border-yellow-400/10 p-6">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">Team Memories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {teamMedia.map((media, idx) => (
                <button
                  key={idx}
                  onClick={() => openTeamModal(idx)}
                  className="overflow-hidden rounded-lg transform hover:scale-105 transition"
                >
                  {media.type === "image" ? (
                    <img
                      src={media.src}
                      alt={`Team ${idx + 1}`}
                      className="w-full h-44 object-cover rounded-lg"
                    />
                  ) : (
                    <video
                      src={media.src}
                      className="w-full h-44 object-cover rounded-lg"
                      muted
                      loop
                      autoPlay
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Player Modal */}
      {openPlayer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/80" onClick={closePlayerModal} />
          <div className="relative max-w-3xl w-full mx-4">
            <div className="bg-[#0f0f10] rounded-2xl p-6 shadow-2xl border border-yellow-400/10">
              <button
                onClick={closePlayerModal}
                className="absolute top-3 right-3 text-gray-300 hover:text-yellow-400 font-bold text-2xl"
              >
                ×
              </button>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-1">
                  {memories[openPlayer.id]?.photos?.length ? (
                    <div className="relative">
                      <img
                        src={memories[openPlayer.id].photos[playerPhotoIndex]}
                        alt={openPlayer.name}
                        className="w-full h-72 object-contain rounded-lg bg-[#111]"
                      />
                      {memories[openPlayer.id].photos.length > 1 && (
                        <>
                          <button
                            onClick={prevPlayerPhoto}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 text-white w-10 h-10 rounded-full"
                          >
                            ‹
                          </button>
                          <button
                            onClick={nextPlayerPhoto}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 text-white w-10 h-10 rounded-full"
                          >
                            ›
                          </button>
                        </>
                      )}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic text-center">No photos available.</p>
                  )}
                </div>

                <div className="md:w-1/3">
                  <h3 className="text-xl font-bold text-yellow-400">{openPlayer.name}</h3>
                  <p className="text-gray-300 mb-3">Jersey #{openPlayer.jersey}</p>
                  <p className="text-gray-300 mb-3">{openPlayer.role}</p>
                  <h4 className="text-yellow-400 font-semibold mb-2">Moments</h4>
                  {memories[openPlayer.id]?.highlights?.length ? (
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                      {memories[openPlayer.id].highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 italic">No moments added yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Modal */}
      {openTeamIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/80" onClick={closeTeamModal} />
          <div className="relative max-w-4xl w-full mx-4">
            <div className="bg-[#0f0f10] rounded-2xl p-4 shadow-2xl border border-yellow-400/10">
              <button
                onClick={closeTeamModal}
                className="absolute top-3 right-3 text-gray-300 hover:text-yellow-400 font-bold text-2xl"
              >
                ×
              </button>
              <div className="flex items-center gap-4">
                <button onClick={prevTeam} className="text-white text-3xl px-3">‹</button>
                <div className="flex-1">
                  {teamMedia[openTeamIndex].type === "image" ? (
                    <img
                      src={teamMedia[openTeamIndex].src}
                      alt={`Team ${openTeamIndex + 1}`}
                      className="w-full h-[60vh] object-contain rounded-lg"
                    />
                  ) : (
                    <video
                      src={teamMedia[openTeamIndex].src}
                      controls
                      className="w-full h-[60vh] object-contain rounded-lg"
                    />
                  )}
                </div>
                <button onClick={nextTeam} className="text-white text-3xl px-3">›</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Memories;
