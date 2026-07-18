import React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

const CITIES = [
  { label: 'House Washing San Jose', href: '/house-washing-san-jose' },
  { label: 'Pressure Washing Santa Clara', href: '/pressure-washing-santa-clara' },
  { label: 'Roof Cleaning Sunnyvale', href: '/roof-cleaning-sunnyvale' },
  { label: 'House Washing Cupertino', href: '/house-washing-cupertino' },
  { label: 'Pressure Washing Campbell', href: '/pressure-washing-campbell' },
  { label: 'Pressure Washing Milpitas', href: '/pressure-washing-milpitas' },
  { label: 'Pressure Washing Los Gatos', href: '/pressure-washing-los-gatos' },
  { label: 'Pressure Washing Saratoga', href: '/pressure-washing-saratoga' },
  { label: 'Pressure Washing Mountain View', href: '/pressure-washing-mountain-view' },
  { label: 'Pressure Washing Palo Alto', href: '/pressure-washing-palo-alto' },
  { label: 'Pressure Washing Fremont', href: '/pressure-washing-fremont' },
  { label: 'Pressure Washing Los Altos', href: '/pressure-washing-los-altos' },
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
