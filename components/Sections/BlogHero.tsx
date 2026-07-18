"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';

interface BlogHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
}

const BlogHero: React.FC<BlogHeroProps> = ({ badge, title, subtitle, imageUrl, imageAlt }) => {
  return (
    <section className="relative min-h-[72vh] w-full flex items-center justify-center overflow-hidden bg-slate-900 pt-24">
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: `url(${imageUrl})` }}
        role="img"
        aria-label={imageAlt}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900 z-0" />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        {badge && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6"
          >
            {badge}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold text-white leading-tight tracking-tight mb-6 text-4xl md:text-6xl lg:text-7xl uppercase"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-slate-300 text-lg md:text-2xl max-w-3xl mx-auto mb-10 font-medium leading-relaxed"
        >
          {subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Button variant="primary" to="/#contact" className="px-8 py-4 text-lg">
            Get a Free Quote
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHero;
