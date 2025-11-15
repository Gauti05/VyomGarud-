import React from 'react';
import { motion } from 'framer-motion';

const highlights = [
  "Military-grade reliability ensuring mission success under extreme conditions.",
  "Real-time autonomous navigation powered by advanced AI algorithms.",
  "Modular design enabling rapid customization and adaptability.",
];

const Highlights = () => {
  return (
    <motion.section
      id="highlights"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-charcoal text-white py-20 px-6 max-w-4xl mx-auto text-center"
    >
      <h2 className="text-4xl font-bold mb-8 font-poppins">Key Highlights</h2>
      <ul className="space-y-6 text-lg font-inter">
        {highlights.map((item, index) => (
          <li
            key={index}
            className="relative pl-8 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-5 before:h-5 before:bg-orange before:rounded-full"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.section>
  );
};

export default Highlights;
