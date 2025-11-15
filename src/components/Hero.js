import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-charcoal text-white min-h-screen flex flex-col justify-center items-center px-6 text-center relative overflow-hidden pt-20"
    >
      <div className="absolute inset-0 opacity-20 bg-gradient-to-tr from-orange via-gray-900 to-charcoal -z-10"></div>

      <h1 className="text-5xl md:text-7xl font-bold font-poppins mb-4">
        VyomGarud
      </h1>

      <p className="text-lg md:text-2xl mb-8 max-w-2xl font-inter">
        Precision Unleashed. Autonomous. Military-Grade UAV Solutions.
      </p>

      <button className="bg-orange hover:bg-orange-700 text-charcoal font-semibold px-8 py-3 rounded-lg shadow-lg transition duration-300 transform hover:scale-105">
        Contact Us
      </button>
    </motion.section>
  );
};

export default Hero;
