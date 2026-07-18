"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const projects = [
  {
    src: "https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650752/image4_ury3nk.jpg",
    type: "image",
    alt: "Before and after driveway pressure washing in San Jose, CA"
  },
  {
    src: "https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650760/image3_pg6vsy.jpg",
    type: "image",
    alt: "Concrete walkway exterior cleaning and stain removal in Santa Clara"
  },
  {
    src: "https://res.cloudinary.com/dbdrkehcp/video/upload/v1783651796/Video_1_o7c5fb.mov",
    type: "video",
    alt: "Video demonstration of soft wash roof cleaning in Sunnyvale"
  },
  {
    src: "https://res.cloudinary.com/dbdrkehcp/image/upload/v1783651807/image1_1_ap276m.jpg",
    type: "image",
    alt: "Professional house washing for siding in Los Gatos"
  },
  {
    src: "https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653239/image1_2_uqwdxm.jpg",
    type: "image",
    alt: "Commercial storefront pressure washing in Mountain View"
  },
  {
    src: "https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg",
    type: "image",
    alt: "Residential deck and patio cleaning in Cupertino"
  },
  {
    src: "https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg",
    type: "image",
    alt: "Eco-friendly exterior house washing results in Palo Alto"
  },
  {
    src: "https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653255/image3_1_qftyws.jpg",
    type: "image",
    alt: "Before and after brick and pavement power washing in Campbell"
  }
];

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<{src: string, type: string, alt?: string} | null>(null);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase"
          >
            SOME OF OUR WORK
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 max-w-2xl mx-auto text-xl font-medium"
          >
            See the difference professional exterior cleaning makes.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden shadow-xl aspect-square bg-slate-100 block cursor-pointer"
            >
              {project.type === 'video' ? (
                <video
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={project.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={project.alt}
                />
              ) : (
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={project.src}
                  alt={project.alt}
                />
              )}
              {/* Subtle overlay on hover to indicate clickability */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 p-4 backdrop-blur-sm"
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 text-white hover:text-slate-300 transition-colors z-50"
            >
              <X className="w-10 h-10" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedProject.type === 'video' ? (
                <video
                  className="w-full h-full max-h-[90vh] object-contain rounded-2xl"
                  src={selectedProject.src}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <img
                  src={selectedProject.src}
                  alt={selectedProject.alt || "Portfolio Enlarge"}
                  className="w-full h-full max-h-[90vh] object-contain rounded-2xl"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
