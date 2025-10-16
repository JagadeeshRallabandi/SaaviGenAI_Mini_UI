import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

// 1️⃣ Dynamic Progress Bar
const ProgressBar = () => {
  const [value, setValue] = useState(50);

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <h2 className="text-xl font-semibold mb-2 text-gray-700">Dynamic Progress Bar</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full mb-3 accent-blue-500"
      />
      <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden relative">
        <div
          className="bg-blue-500 h-6 text-white text-sm flex items-center justify-center transition-all duration-500 ease-in-out"
          style={{ width: `${value}%` }}
        >
          {value}%
        </div>
      </div>
    </div>
  );
};

// 2️⃣ Jumping 3D Image
const JumpingImage = () => (
  <div className="flex flex-col items-center p-4">
    <h2 className="text-xl font-semibold mb-3 text-gray-700">Jumping 3D Image</h2>
    <motion.img
      src="https://picsum.photos/250"
      alt="Jumping"
      className="rounded-xl shadow-lg cursor-pointer"
      whileTap={{
        y: -20,
        rotateX: 15,
        rotateY: 10,
        scale: 1.1,
        boxShadow: "0px 10px 20px rgba(0,0,0,0.3)",
      }}
      transition={{ type: "spring", stiffness: 300 }}
    />
  </div>
);

// 3️⃣ Pumping Heart Icon
const PumpingHeart = () => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex flex-col items-center p-4">
      <h2 className="text-xl font-semibold mb-3 text-gray-700">Pumping Heart Icon</h2>
      <motion.div
        whileTap={{ scale: 1.3 }}
        onClick={() => setLiked(!liked)}
        className="cursor-pointer"
      >
        <Heart
          size={70}
          fill={liked ? "red" : "transparent"}
          color={liked ? "red" : "gray"}
        />
      </motion.div>
    </div>
  );
};

// 4️⃣ Info Popup Button
const InfoPopup = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center p-4">
      <h2 className="text-xl font-semibold mb-3 text-gray-700">Info Popup Button</h2>
      <button
        onClick={() => setOpen(true)}
        className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
      >
        Show Info
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 shadow-xl w-80 relative"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>
            <h3 className="text-lg  text-gray-500 font-bold mb-2">Hello There!</h3>
            <p className="text-sm text-gray-500 mt-1">This is a simple info modal built with React.</p>
            <p className="text-sm text-gray-500 mt-1">
              Click outside or “X” to close.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

// 🌈 Main App Component
// 🌈 Main App Component
const App = () => {
  return (
    <div className="min-h-screen max-w-full bg-gradient-to-br from-blue-50 to-pink-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-gray-800 text-center">
        Mini UI Assignment
      </h1>

      {/* Use a responsive grid instead of flex-col */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 w-full max-w-full px-9">
        <ProgressBar />
        <JumpingImage />
        <PumpingHeart />
        <InfoPopup />
      </div>

      <footer className="text-gray-500 text-sm mt-10 text-center">
        Built by <span className="font-semibold">Jagadeesh Rallabandi</span> 🚀
      </footer>
    </div>
  );
};
export default App;