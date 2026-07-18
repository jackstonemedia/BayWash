"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';

const CallToAction: React.FC = () => {
  return (
    <section className="py-24 relative bg-white">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 border border-slate-100 rounded-3xl p-10 md:p-16 text-center shadow-sm"
        >
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
            Ready to Restore Your Property?
          </h2>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Get a free, no-obligation quote today. Experience the BayWash difference with fast service and spotless results.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
            <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:flex-1 text-base md:text-lg py-4 px-8 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-md transition-colors"
            >
              Get Free Quote
            </button>
            <a 
                href="tel:+14084556504"
                className="w-full sm:flex-1 text-base md:text-lg py-4 px-8 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md transition-colors text-center"
            >
              (408) 455-6504
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
