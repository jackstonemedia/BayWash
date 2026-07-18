"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';
import { Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] lg:min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-slate-900">
      
      {/* 1. Base Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(https://res.cloudinary.com/dbdrkehcp/image/upload/v1768624230/unnamed_s33jri.jpg)' 
        }}
      />
      
      {/* 2. Frosted Glass Overlay */}
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900 z-0" />

      {/* 3. Main Content */}
      <div className="relative z-30 w-full h-full flex flex-col items-center justify-center px-4 md:px-8 pt-32 pb-28 md:pb-32">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center text-center w-full max-w-[1800px]"
        >
          <h1 className="font-display font-extrabold text-white leading-[1.05] tracking-tight mb-6 w-full text-center uppercase">
            <span className="block text-5xl md:text-6xl lg:text-7xl mb-4">
              Professional Exterior Cleaning Services
            </span>
            <span 
              className="block text-2xl md:text-3xl lg:text-4xl mt-3 text-white/90"
            >
              in San Jose, CA
            </span>
          </h1>

          <p className="font-display text-lg md:text-xl text-slate-200 max-w-4xl mx-auto mb-16 md:mb-20 font-normal leading-relaxed px-4">
            Dirt, algae, and weather damage build up over time. Our professional-grade washing techniques safely restore siding, brick, concrete, decks, roofs, and pavement — for homes and businesses alike.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl justify-center items-center mt-6">
            <Button 
                variant="primary"
                icon
                className="w-full flex-1 rounded-md px-8 py-4 text-lg font-bold justify-center"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
                Start your free quote
            </Button>
            <Button to="/portfolio"
                variant="outline" 
                className="w-full flex-1 rounded-md px-8 py-4 text-lg font-bold justify-center"
            >
                View our portfolio
            </Button>
          </div>
        </motion.div>
      </div>
    
    </section>
  );
};

export default Hero;
