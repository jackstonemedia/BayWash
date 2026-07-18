"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const locations = [
  { name: "San Jose", desc: "Our primary service area. We specialize in removing tough algae and dirt from San Jose's suburban driveways and tile roofs to restore neighborhood curb appeal." },
  { name: "Santa Clara", desc: "Protect your tech-hub property with our eco-friendly soft washing. We safely clean siding and solar panels for Santa Clara homes and businesses." },
  { name: "Sunnyvale", desc: "Keep your Sunnyvale property shining year-round. Our professional pressure washing eliminates moss and mildew from shaded concrete and fences." },
  { name: "Cupertino", desc: "Premium exterior cleaning for Cupertino estates. We use safe, low-pressure techniques to protect delicate stucco and premium roofing materials." },
  { name: "Milpitas", desc: "Expert concrete and siding cleaning for Milpitas properties. We remove stubborn dirt and environmental buildup quickly and safely." },
  { name: "Campbell", desc: "Revitalize your Campbell home's exterior. Our team provides detailed deck, patio, and roof washing to enhance your outdoor living spaces." },
  { name: "Los Gatos", desc: "Specialized soft washing for Los Gatos homes. We carefully treat historic and high-end properties to safely remove stains without damage." },
  { name: "Mountain View", desc: "Professional maintenance for Mountain View properties. We offer comprehensive washing for both residential homes and commercial storefronts." },
  { name: "Palo Alto", desc: "High-quality exterior restoration for Palo Alto. Keep your property pristine with our reliable, insured, and detail-oriented cleaning services." },
  { name: "Fremont", desc: "Serving the Fremont community with top-tier pressure washing. We tackle large driveways, expansive roofs, and commercial parking areas." },
  { name: "Saratoga", desc: "Delicate and effective cleaning for Saratoga's beautiful homes. We ensure your property maintains its premium value and immaculate appearance." },
  { name: "Los Altos", desc: "Trusted exterior washing for Los Altos. We specialize in safe roof cleaning and concrete surface restoration for lasting curb appeal." }
];

const ServiceArea: React.FC = () => {
  return (
    <section id="service-area" className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight uppercase"
          >
            OUR SERVICE AREA
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-xl font-medium"
          >
            Proudly providing top-tier exterior cleaning services to San Jose and the surrounding communities.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
           {/* Map Container */}
           <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-3/5 rounded-[2rem] overflow-hidden border border-slate-700 bg-slate-800 shadow-2xl relative min-h-[400px] lg:min-h-full"
           >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101408.21722927236!2d-122.01124653303867!3d37.33359600108341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fcae48af93ff5%3A0xb99d8c0aca9f717b!2sSan%20Jose%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Service Area Map"
              ></iframe>
           </motion.div>

           {/* Locations List */}
           <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-2/5 flex flex-col justify-center"
           >
              <div className="bg-slate-800/60 backdrop-blur-md rounded-3xl p-8 border border-slate-700/50">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                     <MapPin className="text-blue-500 w-6 h-6" />
                     Areas We Serve
                  </h3>
                  <div className="grid grid-cols-1 gap-y-6 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                    {locations.map((loc, index) => (
                      <div key={index} className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                          <span className="text-slate-200 font-bold text-lg">{loc.name}</span>
                        </div>
                        <p className="text-slate-400 text-sm pl-3.5 leading-relaxed">{loc.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-700">
                     <p className="text-slate-400 text-sm">
                       Don't see your city? Contact us to find out if we service your area!
                     </p>
                  </div>
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;
