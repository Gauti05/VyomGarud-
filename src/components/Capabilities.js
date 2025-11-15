import React from 'react';
import { motion } from 'framer-motion';

const products = [
  {
    title: "Advanced UAV Platforms",
    description: "High-performance drones engineered for endurance and precision in critical missions.",
  },
  {
    title: "Modular Payloads",
    description: "Customizable payloads including sensors, cameras, and defense systems for versatile operations.",
  },
  {
    title: "Autonomy Software",
    description: "State-of-the-art AI-driven navigation and real-time decision-making platforms.",
  },
  {
    title: "Field Support & Training",
    description: "Comprehensive operational support and training for seamless deployment and maintenance.",
  },
];

const Capabilities = () => {
  return (
    <motion.section
      id="capabilities"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-charcoal text-white py-20 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-4xl font-bold mb-12 text-center font-poppins">Our Capabilities</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05, boxShadow: "0 0 8px #ff7b00" }}
            className="bg-gray-800 rounded-lg p-6 shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-2xl font-semibold mb-4 font-inter">{product.title}</h3>
            <p className="text-md font-inter leading-relaxed">{product.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Capabilities;

