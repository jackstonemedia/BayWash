import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-200 h-16"
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center h-full py-2">
          <img src="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783603884/image1_boldb2.png" alt="Logo" className="h-full w-auto object-contain" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide">
            Home
          </Link>
          <Link to="/portfolio" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide">
            Portfolio
          </Link>
                    <Link to="/residential" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide">
            Residential
          </Link>
          <Link to="/commercial" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide">
            Commercial
          </Link>
          <a href="tel:555-123-4567" className="text-sm font-bold text-white bg-slate-900 px-5 py-2.5 rounded-md hover:bg-slate-800 transition-colors uppercase tracking-wide">
            Call Us
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
