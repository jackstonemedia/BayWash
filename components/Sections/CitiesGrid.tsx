import React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

const CITIES = [
  { label: 'San Jose', href: '/locations#san-jose' },
  { label: 'Santa Clara', href: '/locations#santa-clara' },
  { label: 'Sunnyvale', href: '/locations#sunnyvale' },
  { label: 'Cupertino', href: '/locations#cupertino' },
  { label: 'Campbell', href: '/locations#campbell' },
  { label: 'Milpitas', href: '/locations#milpitas' },
  { label: 'Los Gatos', href: '/locations#los-gatos' },
  { label: 'Saratoga', href: '/locations#saratoga' },
  { label: 'Mountain View', href: '/locations#mountain-view' },
  { label: 'Palo Alto', href: '/locations#palo-alto' },
  { label: 'Fremont', href: '/locations#fremont' },
  { label: 'Los Altos', href: '/locations#los-altos' },
];

interface CitiesGridProps {
  heading?: string;
  excludeHref?: string;
}

const CitiesGrid: React.FC<CitiesGridProps> = ({
  heading = 'Areas We Serve',
  excludeHref,
}) => {
  const filtered = excludeHref ? CITIES.filter((c) => c.href !== excludeHref) : CITIES;

  return (
    <section className="px-6 py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-8 uppercase tracking-tight text-center">
          {heading}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filtered.map((city) => (
            <Link
              key={city.href}
              href={city.href}
              className="flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 text-blue-500" />
              <span className="leading-tight">{city.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CitiesGrid;
