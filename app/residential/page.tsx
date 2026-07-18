"use client";
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, Droplets, Shield, Sparkles, CheckCircle, Leaf, Sun } from 'lucide-react';
import Button from '../../components/UI/Button';

import QuoteForm from '../../components/Sections/QuoteForm';

const ResidentialPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Section (Dark) */}
      <section className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden bg-slate-900 pt-24">
        {/* Base Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{ 
            backgroundImage: 'url(https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png)' 
          }}
        />
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-slate-900 z-0" />
        
        {/* Main Content */}
        <div className="relative z-30 w-full h-full flex flex-col items-center justify-center px-4 md:px-8 pt-20 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center text-center w-full max-w-5xl"
          >
            <h1 className="font-display font-extrabold text-white leading-[1.05] tracking-tight mb-8 w-full text-center uppercase">
              <span className="block text-4xl md:text-6xl lg:text-7xl mb-4">
                Residential Exterior Cleaning
              </span>
              <span className="block text-xl md:text-3xl text-blue-400 mt-4 tracking-wide">
                Restore Your Home's True Beauty
              </span>
            </h1>
            <p className="font-display text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto mb-10 font-medium leading-relaxed">
              Your home is your most valuable asset. Our professional-grade pressure washing and delicate soft washing services eliminate destructive algae, mold, and grime, instantly boosting curb appeal and protecting your property's structural integrity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
              <Button variant="primary" to="/#contact" className="px-8 py-4 text-lg w-full">
                Get a Free Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. The Problem / Overview (Light) */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
                More Than Just <br/><span className="text-blue-600">Curb Appeal</span>
              </h2>
              <div className="space-y-6 text-lg text-slate-600 font-medium leading-relaxed">
                <p>
                  Over time, your home's exterior is subjected to harsh weather, pollution, and organic growth. Black streaks on your roof, green algae on your siding, and oil stains on your driveway aren't just unsightly—they're actively deteriorating your property.
                </p>
                <p>
                  Algae and mildew feed on the limestone in shingles and the paint on your siding. Left unchecked, this organic growth can lead to costly premature replacements and severe structural rot. 
                </p>
                <p>
                  At BayWash, our comprehensive residential washing services safely eradicate these contaminants at their root. We utilize tailored cleaning solutions that not only clean but sanitize your exterior surfaces, preventing rapid regrowth and preserving your home's value for years to come.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg" alt="Dirty vs Clean House Siding" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl max-w-xs">
                <p className="font-bold text-xl mb-1">Protect Your Investment</p>
                <p className="text-blue-100 text-sm">Regular washing can extend the life of your siding by up to 10 years.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Services (Dark) */}
      <section className="px-6 py-24 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight uppercase"
            >
              Our Residential Services
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 max-w-2xl mx-auto text-xl font-medium"
            >
              From roof to curb, we offer specialized cleaning treatments designed for every surface of your home.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'House Soft Washing',
                desc: 'High pressure can damage vinyl, stucco, and wood siding. Our low-pressure soft wash method uses specialized detergents to gently melt away dirt, mold, and algae.',
                icon: <Home className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Roof Cleaning',
                desc: 'Those black streaks on your roof are Gloeocapsa Magma—a bacteria eating your shingles. Our no-pressure roof treatments kill the bacteria, restoring the roof\'s color and lifespan.',
                icon: <Shield className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Driveway & Concrete',
                desc: 'Using commercial-grade surface cleaners and penetrating degreasers, we lift deep-set oil stains, rust, and tire marks from concrete, brick, and pavers.',
                icon: <Sparkles className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Deck & Fence Restoration',
                desc: 'Weathered wood is revived safely. We strip away gray oxidation, old sealers, and mildew to prepare your outdoor living spaces for fresh stain or sealant.',
                icon: <Leaf className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Gutter Cleaning & Brightening',
                desc: 'We clear internal blockages to prevent foundation damage, and chemically treat the exterior faces to remove unsightly "tiger stripes" and oxidation.',
                icon: <Droplets className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Patio & Pool Deck',
                desc: 'Create a sanitary, slip-free outdoor oasis. We safely wash delicate pool surrounds, flagstone, and stamped concrete to remove slippery algae and grime.',
                icon: <Sun className="w-8 h-8 text-blue-400" />
              }
            ].map((srv, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl hover:bg-slate-800 transition-colors"
              >
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-slate-700/50">
                  {srv.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{srv.title}</h3>
                <p className="text-slate-400 font-medium leading-relaxed">
                  {srv.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Soft Wash Advantage (Light) */}
      <section className="px-6 py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img src="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg" alt="Professional Soft Washing" className="w-full h-full object-cover" />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
                The Soft Wash <br/><span className="text-blue-600">Advantage</span>
              </h2>
              <p className="text-xl text-slate-600 font-medium mb-8 leading-relaxed">
                Not all surfaces should be blasted with high pressure. In fact, high-pressure washing can force water behind siding, blow seals out of double-pane windows, and scar wood.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Safe & Gentle", desc: "We use water pressure similar to a garden hose, relying on science rather than force to clean delicate surfaces." },
                  { title: "100% Eco-Friendly", desc: "Our proprietary cleaning agents are biodegradable, neutralizing organic growth while being completely safe for your pets, plants, and lawn." },
                  { title: "Longer-Lasting Results", desc: "Because soft washing kills the root spores of algae and mold, your home stays cleaner up to 4x longer than traditional pressure washing." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 mt-1">
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-600 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      
      {/* 5. SEO Optimized Content Section */}
      <section className="px-6 py-24 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
              Expert Residential <span className="text-blue-600">Pressure Washing</span> Services
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              Your home is likely your largest investment, and maintaining its exterior is crucial for both curb appeal and structural integrity. BayWash offers professional residential pressure washing and soft washing services designed to safely remove harmful contaminants like mold, mildew, algae, and accumulated dirt from all of your home's exterior surfaces.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 text-slate-600 font-medium leading-relaxed">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">The Importance of Exterior Cleaning</h3>
              <p className="mb-4">
                Over time, weather elements take a toll on your siding, roof, and concrete. Algae and mold don't just look bad—they actively break down building materials. Our expert house washing services utilize the soft wash method, applying eco-friendly detergents at low pressure to melt away organic growth without the risk of water damage associated with high-pressure blasting.
              </p>
              <p>
                From reviving grayed, weathered decks to restoring the original brightness of your driveway, our comprehensive cleaning solutions immediately boost your property value. Whether you are preparing to sell your home or simply taking pride in ownership, professional exterior cleaning makes a night-and-day difference.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">A Safer, Smarter Clean</h3>
              <p className="mb-4">
                Not all pressure washing companies are created equal. We prioritize the safety of your property by using the right technique for each specific surface. Roofs and siding require gentle soft washing, while concrete driveways and stone patios benefit from our professional-grade surface cleaners that extract deep-rooted oil and rust stains evenly.
              </p>
              <p>
                By choosing BayWash, you're partnering with highly-trained professionals who understand the science of cleaning. We use 100% biodegradable solutions that protect your landscaping and family, ensuring a pristine clean that lasts significantly longer than traditional water-only pressure washing.
              </p>
            </div>
          </div>
        </div>
      </section>

      

      {/* 6. CTA (Light) */}
      <QuoteForm />
    </div>
  );
};

export default ResidentialPage;
