import React from 'react';
import type { Metadata } from 'next';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pressure Washing & Exterior Cleaning in San Jose, CA | BayWash Exterior',
  description: 'Professional house washing, roof cleaning, and driveway pressure washing in San Jose, Santa Clara & the South Bay. Free quotes, eco-friendly methods, licensed & insured.',
  verification: {
    google: '8FUVzRSCEscDhmbliuG3hVSdYlLa2nHIed4v4alKUM0',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "BayWash Exterior",
              "telephone": "+1-555-123-4567",
              "email": "hello@baywashexterior.com",
              "address": { "@type": "PostalAddress", "addressLocality": "San Jose", "addressRegion": "CA", "addressCountry": "US" },
              "areaServed": ["San Jose","Santa Clara","Sunnyvale","Cupertino","Milpitas","Campbell","Los Gatos","Mountain View","Palo Alto","Fremont","Saratoga","Los Altos"],
              "priceRange": "$$",
              "url": "https://baywashexterior.com"
            })
          }}
        />
      </head>
      <body>
        <div className="relative min-h-screen selection:bg-blue-500 selection:text-white">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
