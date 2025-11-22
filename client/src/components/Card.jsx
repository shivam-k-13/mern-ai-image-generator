import React from "react";
import { download } from "../assets";
import { downloadImage } from "../utils";

const Card = ({ _id, name, prompt, photo }) => {
  return (
    <div className="bg-[#18181b] border border-gray-800 rounded-xl overflow-hidden shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-transform duration-200">

      <img
        src={photo}
        alt={prompt}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <p className="text-gray-300 text-sm line-clamp-3 mb-3">{prompt}</p>

        <div className="flex justify-between items-center">
          
          <span className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-pink-400 flex items-center justify-center text-black font-bold">
              {name?.[0]?.toUpperCase()}
            </span>
            <span className="text-gray-400 text-sm">{name}</span>
          </span>

          <button onClick={() => downloadImage(_id, photo)}>
            <img src={download} alt="download" className="w-5 invert opacity-75 hover:opacity-100" />
          </button>

        </div>
      </div>
    </div>
  );
};

export default Card;
