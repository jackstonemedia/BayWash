import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Calendar, Tag } from 'lucide-react';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Blog & Resources | BayWash Exterior',
  description: 'Expert advice, tips, and guides on pressure washing, soft washing, and exterior maintenance in the Bay Area.',
};

const BLOG_POSTS = [
  {
    href: '/blog/house-washing-san-jose',
    title: 'The Complete Guide to House Washing in San Jose',
    description: 'Everything you need to know about safely cleaning your home\'s exterior — soft washing, frequency, what\'s included, and DIY vs. professional.',
    category: 'Residential',
    date: 'March 15, 2024',
    readTime: '8 min read',
    featured: true,
    image: 'https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png'
  },
  {
    href: '/blog/roof-cleaning',
    title: 'Roof Cleaning Guide: Algae, Moss & Black Streaks',
    description: 'Understand Gloeocapsa Magma, the soft wash process, and how to safely clean asphalt shingles, tile, and metal roofs.',
    category: 'Maintenance',
    date: 'March 10, 2024',
    readTime: '6 min read',
    featured: false,
    image: 'https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg'
  },
  {
    href: '/blog/driveway-cleaning',
    title: 'Driveway & Concrete Pressure Washing Guide',
    description: 'Oil stains, tire marks, rust, moss — how professionals remove every type of stain from concrete driveways and surfaces.',
    category: 'Residential',
    date: 'March 5, 2024',
    readTime: '5 min read',
    featured: false,
    image: 'https://res.cloudinary.com/dbdrkehcp/image/upload/v1783603884/image1_boldb2.png' // fallback image
  },
  {
    href: '/blog/commercial-pressure-washing',
    title: 'Commercial Pressure Washing: Complete Guide',
    description: 'Storefronts, parking lots, HOA communities, restaurants, and office buildings — what commercial exterior cleaning involves.',
    category: 'Commercial',
    date: 'February 28, 2024',
    readTime: '7 min read',
    featured: false,
  },
  {
    href: '/blog/soft-washing-explained',
    title: 'What Is Soft Washing? Low-Pressure Cleaning Explained',
    description: 'The chemicals, equipment, and technique behind soft washing — and when NOT to use high-pressure on your home.',
    category: 'Technique',
    date: 'February 20, 2024',
    readTime: '6 min read',
    featured: false,
  },
  {
    href: '/blog/concrete-cleaning',
    title: 'Concrete & Sidewalk Cleaning Services Guide',
    description: 'Mold, oil, rust, gum, and organic stains — how to restore patios, walkways, and sidewalks to like-new condition.',
    category: 'Commercial',
    date: 'February 15, 2024',
    readTime: '4 min read',
    featured: false,
  },
  {
    href: '/blog/deck-cleaning',
    title: 'Deck Washing & Restoration: Cedar, Redwood & Composite',
    description: 'How to safely clean different deck materials, prep for staining, and extend the life of your outdoor living space.',
    category: 'Residential',
    date: 'February 10, 2024',
    readTime: '5 min read',
    featured: false,
  },
  {
    href: '/blog/fence-cleaning',
    title: 'Fence Cleaning: Wood, Vinyl, Composite & Metal',
    description: 'Each fence material requires a different approach. Learn what works and what could damage your fence.',
    category: 'Residential',
    date: 'February 5, 2024',
    readTime: '5 min read',
    featured: false,
  },
  {
    href: '/blog/gutter-brightening',
    title: 'Gutter Brightening & Tiger Stripe Removal',
    description: 'The difference between gutter cleaning, whitening, and brightening — and how tiger stripe removal works.',
    category: 'Maintenance',
    date: 'January 28, 2024',
    readTime: '4 min read',
    featured: false,
  },
  {
    href: '/blog/commercial-property-maintenance',
    title: 'Commercial Property Maintenance Washing Plans',
    description: 'Monthly washing programs for HOAs, property managers, retail centers, schools, medical offices, and more.',
    category: 'Commercial',
    date: 'January 20, 2024',
    readTime: '6 min read',
    featured: false,
  },
  {
    href: '/blog/before-after-showcase',
    title: 'Before & After Pressure Washing Showcase',
    description: 'Real project results — the problem, the process, and the transformation on homes and businesses across the South Bay.',
    category: 'Showcase',
    date: 'January 15, 2024',
    readTime: '3 min read',
    featured: false,
  },
  {
    href: '/blog/seasonal-cleaning-guide',
    title: 'Seasonal Exterior Cleaning Guide for Bay Area Homes',
    description: 'What to clean each season and a recommended maintenance schedule for San Jose and South Bay homeowners.',
    category: 'Maintenance',
    date: 'January 5, 2024',
    readTime: '7 min read',
    featured: false,
  },
];

export default function BlogHub() {
  const featuredPost = BLOG_POSTS.find(p => p.featured) || BLOG_POSTS[0];
  const regularPosts = BLOG_POSTS.filter(p => p !== featuredPost);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-slate-900 pt-32 pb-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">
            <BookOpen className="w-4 h-4" />
            Our Blog
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Exterior Cleaning Insights
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
            Expert advice, seasonal maintenance tips, and professional guides to keep your property looking pristine year-round.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 max-w-7xl mx-auto -mt-10 relative z-10">
        {/* Featured Post */}
        <Link 
          href={featuredPost.href}
          className="group block bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 mb-16 hover:shadow-2xl hover:border-blue-300 transition-all duration-300"
        >
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-auto w-full relative overflow-hidden bg-slate-200">
              {featuredPost.image ? (
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                  style={{ backgroundImage: `url(${featuredPost.image})` }}
                />
              ) : (
                <div className="absolute inset-0 bg-blue-100 flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-blue-300" />
                </div>
              )}
            </div>
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {featuredPost.category}
                </span>
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {featuredPost.date}
                </span>
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredPost.readTime}
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4 group-hover:text-blue-700 transition-colors leading-tight">
                {featuredPost.title}
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {featuredPost.description}
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all">
                Read Full Article <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </Link>

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, i) => (
            <Link
              key={i}
              href={post.href}
              className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300"
            >
              {post.image ? (
                <div className="h-48 w-full overflow-hidden relative border-b border-slate-100">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url(${post.image})` }}
                  />
                </div>
              ) : (
                <div className="h-48 w-full bg-slate-50 border-b border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors">
                  <BookOpen className="w-10 h-10 text-slate-300" />
                </div>
              )}
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider mb-4">
                  <span className="text-blue-600">
                    {post.category}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500">
                    {post.date}
                  </span>
                </div>
                
                <h3 className="font-black text-slate-900 text-xl mb-3 group-hover:text-blue-700 transition-colors leading-snug">
                  {post.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-6">
                  {post.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white text-blue-600 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <QuoteForm />
    </div>
  );
}
