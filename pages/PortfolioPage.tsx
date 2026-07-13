import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, Quote, Target, Shield, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../components/Sections/Portfolio';
import ImageSlider from '../components/UI/ImageSlider';
import QuoteForm from '../components/Sections/QuoteForm';

const PortfolioPage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<{src: string, type: string} | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-24 pb-24">
      {/* Hero / Philosophy Section */}
      <section className="relative px-6 pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-12 font-medium">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-8 tracking-tight uppercase leading-[1.05]">
                Our <span className="text-slate-900">Work</span>
              </h1>
              <div className="relative">
                <Quote className="absolute -top-6 -left-8 w-16 h-16 text-slate-100 -z-10 rotate-180" />
                <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium">
                  "We don't just wash surfaces; we restore pride in ownership. Every property tells a story, and our job is to uncover the beauty that weather and time have hidden away. We treat your home or business with the exact same care and attention to detail as if it were our own."
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-1 bg-slate-900 rounded-full" />
                  <p className="text-slate-900 font-bold uppercase tracking-wider text-sm">The BayWash Philosophy</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-slate-900/10 z-10 pointer-events-none" />
                <ImageSlider 
                  isSideBySide={true}
                  imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650760/image3_pg6vsy.jpg"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative px-6 py-24 overflow-hidden bg-slate-900 border-y border-slate-800">
        {/* Background Layers */}
        <div className="absolute inset-0 w-full h-full pointer-events-none"> 
          <div className="absolute inset-0 bg-slate-900 z-0" />
          {/* Main Background Image */}
          <div className="absolute inset-0 bg-cover bg-center z-1" style={{ backgroundImage: "url(https://res.cloudinary.com/dbdrkehcp/image/upload/v1768624230/unnamed_s33jri.jpg)" }} />
          {/* Overlays for readability */}
          <div className="absolute inset-0 bg-slate-900/40 z-3 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/50 to-slate-900 z-3" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight uppercase text-white">Why Choose BayWash?</h2>
            <p className="text-white text-lg md:text-xl max-w-2xl mx-auto font-medium">We've built our reputation on reliability, advanced techniques, and a genuine commitment to our community.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 backdrop-blur-md shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                <Target className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Precision & Detail</h3>
              <p className="text-slate-300 leading-relaxed font-medium">
                We don't cut corners. From adjusting pressure levels for delicate surfaces to ensuring every crack and crevice is spotless, our meticulous approach sets us apart.
              </p>
            </div>
            
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 backdrop-blur-md shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Professional Grade</h3>
              <p className="text-slate-300 leading-relaxed font-medium">
                Using industrial-grade equipment and eco-friendly cleaning solutions allows us to tackle the toughest stains safely without damaging your property's landscaping.
              </p>
            </div>

            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 backdrop-blur-md shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                <Heart className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Customer First</h3>
              <p className="text-slate-300 leading-relaxed font-medium">
                Clear communication, punctual arrivals, and a satisfaction guarantee. We treat every client like a neighbor because we're proud to serve our local community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="px-6 py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight uppercase">
                Recent Transformations
              </h2>
              <p className="text-slate-600 max-w-2xl text-lg font-medium">
                Browse through some of our favorite recent projects, showcasing both residential and commercial properties.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {projects.map((project, i) => (
              <motion.div 
                key={i}
                onClick={() => setSelectedProject(project)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative overflow-hidden shadow-lg hover:shadow-xl aspect-[4/5] bg-slate-200 block cursor-pointer rounded-3xl transition-all"
              >
                {project.type === 'video' ? (
                  <video
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={project.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.src})` }}
                  />
                )}
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/0 to-slate-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/95 p-4 md:p-8 backdrop-blur-md"
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-50 p-2"
            >
              <X className="w-8 h-8 md:w-10 md:h-10" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-6xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center bg-black/50"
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
                  alt="Portfolio Enlarge"
                  className="w-full h-full max-h-[90vh] object-contain rounded-2xl"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortfolioPage;
