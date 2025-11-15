import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactFooter = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-charcoal text-white py-16 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-poppins mb-8">Contact VyomGarud</h2>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6 text-left">
            <label className="block">
              <span className="text-sm font-semibold mb-1 block">Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange"
                placeholder="Your Name"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold mb-1 block">Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange"
                placeholder="you@example.com"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold mb-1 block">Message</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange"
                placeholder="Your message"
              ></textarea>
            </label>

            <button
              type="submit"
              className="bg-orange hover:bg-orange-700 text-charcoal font-bold py-3 px-8 rounded transition transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        ) : (
          <p className="text-xl font-semibold text-orange">Thank you! Your message has been sent.</p>
        )}

        <div className="mt-12 border-t border-gray-700 pt-6 text-sm font-inter">
          <p>© {new Date().getFullYear()} VyomGarud. All rights reserved.</p>
          <p className="mt-2">
            Email:{' '}
            <a
              href="mailto:contact@vyomgarud.com"
              className="text-orange hover:underline"
            >
              contact@vyomgarud.com
            </a>{' '}
            | Phone:{' '}
            <a href="tel:+918881444693" className="text-orange hover:underline">
              +91 8881444693
            </a>
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default ContactFooter;
