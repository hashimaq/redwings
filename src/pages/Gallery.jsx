// src/pages/Gallery.jsx
import React, { useState } from "react";

// Import 4 images
import photo from "../assets/gallery/photo.jpg";
import photo1 from "../assets/gallery/photo1.jpg";
import photo3 from "../assets/gallery/photo3.png";
import photo4 from "../assets/gallery/photo4.png";

const images = [photo, photo1, photo3, photo4];

const Gallery = () => {
  const [popupImg, setPopupImg] = useState(null);

  return (
    <div className="min-h-screen bg-red-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-red-700 text-center mb-8">
        Gallery
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            onClick={() => setPopupImg(img)}
          >
            <img
              src={img}
              alt={`Gallery ${idx + 1}`}
              className="w-full h-60 object-cover transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {popupImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
          onClick={() => setPopupImg(null)}
        >
          <img
            src={popupImg}
            alt="Popup"
            className="max-h-full max-w-full rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;
