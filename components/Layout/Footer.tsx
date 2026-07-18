"use client";
import React from 'react';
import { Droplets, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter text-white">
                BAYWASH<span className="text-white">EXTERIOR</span>
              </span>
            </div>
            <p className="text-white max-w-sm mb-6 font-medium">
              Professional exterior cleaning services committed to quality, safety, and customer satisfaction. Making your property shine again.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white hover:text-slate-300 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-white hover:text-slate-300 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white hover:text-slate-300 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">Services</h4>
            <ul className="space-y-3 text-white text-sm font-medium">
              <li className="hover:text-slate-300 cursor-pointer transition-colors">House Washing</li>
              <li className="hover:text-slate-300 cursor-pointer transition-colors">Roof Cleaning</li>
              <li className="hover:text-slate-300 cursor-pointer transition-colors">Driveway & Concrete</li>
              <li className="hover:text-slate-300 cursor-pointer transition-colors">Commercial Cleaning</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">Contact</h4>
            <ul className="space-y-3 text-white text-sm font-medium">
              <li>Serving the Greater Bay Area</li>
              <li>(555) 123-4567</li>
              <li>hello@baywashexterior.com</li>
              <li className="text-white pt-2 font-bold">Licensed & Professional</li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-white text-sm font-medium">
          <p>&copy; {new Date().getFullYear()} BayWash Exterior. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
