import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const { theme } = useOutletContext();

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        theme === "light"
          ? "bg-gradient-to-br from-indigo-100 via-white to-purple-100 text-gray-800"
          : "bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
      }`}
    >
      <div className="text-center px-4">

        {/* Animated Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-6"
        >
          <span className="block">Welcome to</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            Our Club
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl opacity-80 max-w-xl mx-auto"
        >
          Manage members, track income & expenses, and keep everything organized
          — all in one place.
        </motion.p>

        {/* Floating Glow Effect */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 flex justify-center"
        >
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 blur-3xl opacity-40"></div>
        </motion.div>

      </div>
    </div>
  );
};

export default Home;
