"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, ThumbsUp, Award, Clock, Droplets, Zap, Sparkles } from 'lucide-react';

const badges = [
  { icon: ShieldCheck, text: "Licensed & Professional" },
  { icon: Leaf, text: "Eco-Friendly Solutions" },
  { icon: ThumbsUp, text: "Satisfaction Guarantee" },
  { icon: Award, text: "Top Rated Business" },
  { icon: Clock, text: "Fast & Reliable Service" },
  { icon: Droplets, text: "Deep Stain Removal" },
  { icon: Zap, text: "Professional Equipment" },
  { icon: Sparkles, text: "Spotless Results" },
];

const TrustBadges: React.FC = () => {
  // Duplicate badges to create a seamless infinite loop
  const marqueeBadges = [...badges, ...badges];

  return (
    <div className="w-full relative z-30 -mt-7 mb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto bg-white/95 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full py-4 overflow-hidden relative">
        
        {/* Gradient fades on left and right for seamless entrance/exit */}
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-white/90 to-transparent z-10 rounded-l-full"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-white/90 to-transparent z-10 rounded-r-full"></div>

        <motion.div 
          className="flex items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
        >
          {marqueeBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2.5 text-slate-700 px-8 sm:px-12 shrink-0">
              <badge.icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-blue-600" />
              <span className="font-bold text-xs sm:text-sm uppercase tracking-wide whitespace-nowrap">{badge.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TrustBadges;
