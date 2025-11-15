import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-charcoal text-white py-20 px-6 max-w-5xl mx-auto text-center"
    >
      <h2 className="text-4xl font-bold mb-6 font-poppins">About VyomGarud</h2>
      <p className="text-lg md:text-xl max-w-3xl mx-auto font-inter leading-relaxed">
        VyomGarud delivers cutting-edge drone technology for critical operations.
        Our mission is to empower defense and industry sectors with precision,
        unparalleled autonomy, and military-grade reliability.
      </p>
    </motion.section>
  );
};

export default About;
