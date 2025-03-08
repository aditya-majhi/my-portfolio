import React from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-800/90 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <motion.div
            className="text-2xl font-bold text-blue-500 mb-4 md:mb-0"
            whileHover={{ scale: 1.05 }}
          >
            AM<span className="text-white">.dev</span>
          </motion.div>

          <motion.a
            href="#home"
            className="bg-blue-600 hover:bg-blue-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={20} />
          </motion.a>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Aditya Majhi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
