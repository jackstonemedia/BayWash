"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import Button from '../UI/Button';

interface CityHeroProps {
  city: string;
  service: string;
  intro: string;
  imageUrl: string;
  imageAlt: string;
}

const CityHero: React.FC<CityHeroProps> = ({ city, service, intro, imageUrl, imageAlt }) => {
  return (
    <section className="relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden bg-slate-900 pt-24">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-45"
        style={{ backgroundImage: `url(${imageUrl})` }}
        role="img"
        aria-label={imageAlt}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/75 via-slate-900/50 to-slate-900 z-0" />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Serving {city}, CA</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold text-white leading-tight tracking-tight mb-6 text-4xl md:text-6xl uppercase"
        >
          {service} in {city}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 font-medium leading-relaxed"
        >
          {intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button variant="primary" to="/#contact" className="px-8 py-4 text-lg">
            Get a Free Quote
          </Button>
          <a
            href="tel:+14084556504"
            className="px-8 py-4 text-lg font-bold text-white border-2 border-white/40 rounded-xl hover:border-white transition-colors uppercase tracking-wide"
          >
            Call (408) 455-6504
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CityHero;
