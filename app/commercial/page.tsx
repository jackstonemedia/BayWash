"use client";
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, Store, Clock, Calendar, CheckCircle, Target, Shield, Briefcase, MapPin } from 'lucide-react';
import Button from '../../components/UI/Button';

import QuoteForm from '../../components/Sections/QuoteForm';

const CommercialPage: React.FC = () => {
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
            backgroundImage: 'url(https://res.cloudinary.com/dbdrkehcp/image/upload/v1783654982/Night-view-of-mixed-use-building-in-San-Jose-1_pb92tj.png)' 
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
                Commercial Exterior Cleaning
              </span>
              <span className="block text-xl md:text-3xl text-blue-400 mt-4 tracking-wide">
                Protect Your Brand's First Impression
              </span>
            </h1>
            <p className="font-display text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto mb-10 font-medium leading-relaxed">
              Customers judge your business before they even walk through the door. Maintain a spotless, professional, and compliant exterior with our industrial-grade commercial pressure washing and maintenance plans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
              <Button variant="primary" to="/#contact" className="px-8 py-4 text-lg w-full">
                Get a Business Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. The Commercial Advantage (Light) */}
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
                Clean Exteriors Drive <br/><span className="text-blue-600">Better Business</span>
              </h2>
              <div className="space-y-6 text-lg text-slate-600 font-medium leading-relaxed">
                <p>
                  A dirty storefront, oil-stained parking lot, or foul-smelling dumpster pad creates an immediate negative perception of your business. In highly competitive markets, cleanliness signals professionalism, attention to detail, and care for customer safety.
                </p>
                <p>
                  Commercial properties face unique challenges: high foot traffic, heavy vehicle pollution, chewing gum, graffiti, and strict municipal compliance regulations. Standard residential equipment simply isn't powerful enough to handle these industrial-grade messes.
                </p>
                <p>
                  BayWash utilizes heavy-duty, hot-water pressure washing systems capable of cutting through thick grease and deeply ingrained stains. We provide tailored, recurring maintenance solutions that keep your property pristine while you focus on running your business.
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
                <img src="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653255/image3_1_qftyws.jpg" alt="Commercial Property Cleaning" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-6 rounded-2xl shadow-xl max-w-xs">
                <p className="font-bold text-xl mb-1 flex items-center gap-2"><Briefcase className="w-5 h-5 text-blue-400"/> Fully Compliant</p>
                <p className="text-slate-300 text-sm">We strictly adhere to local EPA water reclamation and disposal regulations.</p>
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
              Commercial Capabilities
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 max-w-2xl mx-auto text-xl font-medium"
            >
              Tailored high-performance exterior cleaning for retail, corporate, and multi-unit facilities.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Storefront & Awning Washing',
                desc: 'Attract more foot traffic. We gently clean exterior facades, signage, awnings, and walkways to ensure your retail space looks inviting and well-maintained.',
                icon: <Store className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Parking Lot & Garage Cleaning',
                desc: 'Using high-flow surface cleaners and hot water, we eradicate oil spills, tire marks, dirt, and chewing gum, restoring the safety and aesthetics of your parking areas.',
                icon: <Building2 className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Dumpster Pad Sanitization',
                desc: 'A dirty dumpster pad is a biohazard. Our hot-water treatments cut through grease, eliminate foul odors, and sanitize the area to deter pests and ensure health code compliance.',
                icon: <Shield className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Multi-Unit & HOA Properties',
                desc: 'We handle large-scale cleaning for apartment complexes, condos, and HOAs. We clean common areas, building exteriors, and breezeways to boost tenant satisfaction.',
                icon: <CheckCircle className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Graffiti & Rust Removal',
                desc: 'Vandalism and rust can severely damage your brand image. We use specialized, environmentally safe chemicals to rapidly remove graffiti and mineral stains without etching the masonry.',
                icon: <Target className="w-8 h-8 text-blue-400" />
              },
              {
                title: 'Drive-Thru & Gas Station Lanes',
                desc: 'High-traffic vehicle lanes collect immense amounts of oil and fluid drops. We provide recurring hot-water degreasing to prevent slip hazards and maintain a clean environment.',
                icon: <MapPin className="w-8 h-8 text-blue-400" />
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

      {/* 4. Built for Business (Light) */}
      <section className="px-6 py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
              The BayWash Commercial Standard
            </h2>
            <p className="text-slate-600 text-xl font-medium max-w-2xl mx-auto">
              We operate with strict professionalism to ensure zero disruption to your daily operations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl text-center">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Clock className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">After-Hours Scheduling</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                We work around your hours. We offer evening, night, and weekend cleaning slots to ensure your customers and employees are never inconvenienced.
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl text-center">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Professional & Compliant</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                We carry comprehensive $2M liability and compliance training. We utilize wash water recovery systems to comply with all municipal storm drain laws.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl text-center">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Calendar className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Routine Maintenance</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                Set it and forget it. We offer customizable weekly, monthly, and quarterly service contracts at discounted rates to keep your property consistently flawless.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      {/* 5. SEO Optimized Content Section */}
      <section className="px-6 py-24 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
              Top-Rated Commercial <span className="text-blue-600">Pressure Washing</span> in the Bay Area
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              Maintaining a spotless exterior is critical for any Bay Area business. A clean property attracts customers, ensures safety compliance, and protects your real estate investment from long-term damage caused by pollution, mold, and urban grime. Our professional commercial pressure washing services are designed to meet the rigorous demands of property managers, HOAs, retail centers, and industrial facilities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 text-slate-600 font-medium leading-relaxed">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Why First Impressions Matter</h3>
              <p className="mb-4">
                Before a customer ever steps foot inside your establishment, they judge your business based on the exterior. Greasy walkways, graffiti-covered walls, and dirty awnings send the wrong message. We use specialized hot-water pressure washing to eradicate the toughest commercial stains, from chewing gum to motor oil.
              </p>
              <p>
                As a leading provider of exterior building maintenance in the region, BayWash understands local environmental regulations. Our water reclamation systems ensure that all cleaning runoff is handled professionally, keeping your business compliant with local EPA guidelines while achieving an immaculate clean.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Protecting Your Property Value</h3>
              <p className="mb-4">
                Routine commercial exterior cleaning isn't just about aesthetics; it's a vital preventative maintenance strategy. Acidic bird droppings, mold, and industrial pollutants can degrade concrete, etch glass, and destroy paint over time. 
              </p>
              <p>
                By scheduling regular professional pressure washing, you extend the lifespan of your exterior surfaces, saving tens of thousands of dollars in premature repair and repainting costs. From storefronts to multi-story parking garages, our highly-trained technicians deliver unparalleled results safely and efficiently.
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

export default CommercialPage;
