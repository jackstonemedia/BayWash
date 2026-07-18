import React from 'react';
import type { Metadata } from 'next';
import { MapPin, CheckCircle2, Navigation } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Service Areas | Pressure Washing in San Jose & Santa Clara County',
  description: 'BayWash Exterior provides top-rated pressure washing, soft washing, and roof cleaning across San Jose, Santa Clara, Sunnyvale, Cupertino, and the entire South Bay.',
};

const LOCATIONS = [
  { id: 'san-jose', name: 'San Jose', desc: 'Comprehensive residential and commercial exterior cleaning across all San Jose neighborhoods.' },
  { id: 'santa-clara', name: 'Santa Clara', desc: 'Expert pressure washing and soft washing for homes and businesses in Santa Clara.' },
  { id: 'sunnyvale', name: 'Sunnyvale', desc: 'Specialized roof cleaning, house washing, and concrete cleaning in Sunnyvale.' },
  { id: 'cupertino', name: 'Cupertino', desc: 'Delicate soft washing for Cupertino homes, preserving paint and siding.' },
  { id: 'campbell', name: 'Campbell', desc: 'Professional exterior cleaning to keep Campbell properties looking their best.' },
  { id: 'milpitas', name: 'Milpitas', desc: 'Reliable driveway, patio, and roof cleaning services throughout Milpitas.' },
  { id: 'los-gatos', name: 'Los Gatos', desc: 'Premium soft washing and roof treatments for Los Gatos estates and homes.' },
  { id: 'saratoga', name: 'Saratoga', desc: 'High-end exterior maintenance and gentle soft washing in Saratoga.' },
  { id: 'mountain-view', name: 'Mountain View', desc: 'Commercial and residential pressure washing for the Mountain View area.' },
  { id: 'palo-alto', name: 'Palo Alto', desc: 'Expert roof cleaning and house washing for Palo Alto properties.' },
  { id: 'fremont', name: 'Fremont', desc: 'Complete exterior restoration and pressure washing across Fremont.' },
  { id: 'los-altos', name: 'Los Altos', desc: 'Detailed exterior cleaning and soft washing for Los Altos residents.' },
];

const SERVICES = [
  'House Washing (Soft Wash)',
  'Roof Cleaning & Algae Removal',
  'Driveway & Concrete Cleaning',
  'Commercial Property Maintenance',
  'Deck & Fence Restoration',
  'Gutter Brightening',
];

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'BayWash Exterior',
  image: 'https://res.cloudinary.com/dbdrkehcp/image/upload/v1783603884/image1_boldb2.png',
  telephone: '(408) 455-6504',
  url: 'https://baywashexterior.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Jose',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  areaServed: LOCATIONS.map(loc => ({
    '@type': 'City',
    name: loc.name,
    containedInPlace: {
      '@type': 'State',
      name: 'California'
    }
  })),
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 37.3382,
      longitude: -121.8863
    },
    geoRadius: '40000'
  }
};

export default function LocationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      
      <div className="min-h-screen bg-slate-50">
        <CityHero 
          city="The South Bay"
          service="Professional Exterior Cleaning"
          intro="Top-rated pressure washing, roof cleaning, and soft washing across San Jose, Santa Clara County, and the surrounding communities."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg"
          imageAlt="BayWash Exterior Cleaning Service Area"
        />

        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-4">
                  Our Service Area
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  BayWash Exterior is proud to provide professional pressure washing, soft washing, and roof cleaning services to homeowners and property managers throughout Santa Clara County and the surrounding South Bay communities.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {LOCATIONS.map((city) => (
                  <div 
                    key={city.id} 
                    id={city.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group scroll-mt-24"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {city.name}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {city.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content / Sidebar */}
            <div className="lg:col-span-5 space-y-8">
              {/* Services List */}
              <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 uppercase tracking-wide">
                  <Navigation className="w-5 h-5 text-blue-400" />
                  Services We Offer
                </h3>
                <ul className="space-y-4">
                  {SERVICES.map((service, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                      <span className="font-semibold text-slate-200">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Map Placeholder */}
              <div className="bg-slate-200 rounded-3xl h-64 w-full flex items-center justify-center border-4 border-white shadow-lg overflow-hidden relative">
                <div className="absolute inset-0 opacity-40 bg-[url('https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg')] bg-cover bg-center mix-blend-overlay" />
                <div className="text-center relative z-10">
                  <MapPin className="w-10 h-10 text-slate-500 mx-auto mb-2 opacity-50" />
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Service Map Area</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        <QuoteForm />
      </div>
    </>
  );
}
