"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

export interface RelatedGuide {
  title: string;
  href: string;
  description: string;
}

interface RelatedGuidesProps {
  guides: RelatedGuide[];
  heading?: string;
}

const RelatedGuides: React.FC<RelatedGuidesProps> = ({
  guides,
  heading = 'Related Guides',
}) => {
  return (
    <section className="px-6 py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 uppercase tracking-tight">
            {heading}
          </h2>
          <p className="text-slate-500 font-medium">
            Explore more expert exterior cleaning resources.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={guide.href}
                className="group flex flex-col h-full bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-blue-200 transition-all"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                  {guide.title}
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed flex-1 mb-4">
                  {guide.description}
                </p>
                <span className="flex items-center gap-1.5 text-blue-600 text-sm font-bold group-hover:gap-2.5 transition-all">
                  Read Guide <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedGuides;
