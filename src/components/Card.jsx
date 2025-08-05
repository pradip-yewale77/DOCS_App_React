import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";

function Card({ data, reference }) {
  // Tailwind-compatible color map
  const tagColors = {
    sky: "bg-sky-600",
    green: "bg-green-600",
    red: "bg-red-600",
    blue: "bg-blue-600",
    orange: "bg-orange-600",
    yellow: "bg-yellow-600",
    purple: "bg-purple-600",
    pink: "bg-pink-600",
  };

  return (
    <motion.div
      drag
      dragConstraints={reference}
      dragElastic={0.2}
      whileDrag={{ scale: 0.1 }}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 10 }}
      className="w-60 h-72 rounded-[20px] bg-zinc-900/90 text-white p-5 flex flex-col justify-between shadow-xl backdrop-blur-md"
    >
      {/* File Icon & Description */}
      <div>
        <FaRegFileAlt className="text-2xl mb-2" />
        <p className="text-sm">{data.desc}</p>
      </div>

      {/* Footer Section */}
      <div className="mt-4">
        {/* File Size and Icon */}
        <div className="flex items-center justify-between mb-2">
          <h5 className="text-xs text-zinc-400">{data.filesize}</h5>
          <span className="w-6 h-6 bg-zinc-600 rounded-full flex items-center justify-center">
            {data.close ? (
              <IoClose />
            ) : (
              <LuDownload size="0.8em" color="#fff" />
            )}
          </span>
        </div>

        {/* Tag Button */}
        <div
          className={`tag w-full py-3 ${
            tagColors[data.tag?.tagColor] || "bg-sky-600"
          } hover:bg-opacity-90 transition-all duration-300 rounded-b-[20px] flex items-center justify-center cursor-pointer`}
        >
          <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
            {data.tag?.tagTitle || "Download Now"}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

export default Card;
