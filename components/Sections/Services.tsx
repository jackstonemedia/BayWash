"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase"
          >
            SERVICING RESIDENTIAL AND COMMERCIAL
          </motion.h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-xl font-medium">
            Specialized cleaning solutions tailored to your property type.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Residential */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group rounded-[2rem] bg-white shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col border border-slate-100"
          >
            <div className="h-64 overflow-hidden relative">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-8 flex items-center">
                 <h2 className="text-3xl font-black text-white">Residential</h2>
              </div>
            </div>
            
            <div className="p-8 lg:p-10 flex flex-col flex-grow">
              <p className="text-slate-600 mb-8 text-lg font-medium leading-relaxed flex-grow">
                Boost your home's curb appeal and protect your investment. We safely remove dirt, mold, and algae from siding, roofs, and driveways.
              </p>
              
              <div className="space-y-4 mb-10">
                {['House Washing', 'Roof Cleaning', 'Driveway & Patio', 'Deck & Fence'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <h3 className="text-slate-700 font-medium m-0 text-base">• {item}</h3>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-row gap-3">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex-1 min-w-0 text-base lg:text-lg py-3 px-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  Get Home Quote
                </button>
                <a
                  href="/residential"
                  className="flex-1 min-w-0 text-base lg:text-lg py-3 px-3 border-2 border-slate-300 text-slate-700 hover:bg-slate-50 font-bold rounded-md transition-colors text-center whitespace-nowrap"
                >
                  Learn More
                </a>
              </div>
            </div>
          </motion.div>

          {/* Commercial */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group rounded-[2rem] bg-slate-900 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col"
          >
            <div className="h-64 overflow-hidden relative">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://res.cloudinary.com/dbdrkehcp/image/upload/v1783654982/Night-view-of-mixed-use-building-in-San-Jose-1_pb92tj.png')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
              <div className="absolute bottom-6 left-8 flex items-center">
                 <h2 className="text-3xl font-black text-white">Commercial</h2>
              </div>
            </div>
            
            <div className="p-8 lg:p-10 flex flex-col flex-grow">
              <p className="text-slate-300 mb-8 text-lg font-medium leading-relaxed flex-grow">
                Maintain a professional image for your business. We handle storefronts, parking lots, and multi-unit properties with flexible scheduling.
              </p>
              
              <div className="space-y-4 mb-10">
                {['Storefront Cleaning', 'Parking Lots & Garages', 'Dumpster Pads', 'Multi-Unit Properties'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <h3 className="text-slate-200 font-medium m-0 text-base">• {item}</h3>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-row gap-3">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex-1 min-w-0 text-base lg:text-lg py-3 px-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  Get Quote
                </button>
                <a
                  href="/commercial"
                  className="flex-1 min-w-0 text-base lg:text-lg py-3 px-3 border-2 border-slate-600 text-slate-300 hover:bg-slate-800 font-bold rounded-md transition-colors text-center whitespace-nowrap"
                >
                  Learn More
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
