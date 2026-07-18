import React from 'react';
import Hero from '../components/Sections/Hero';
import TrustBadges from '../components/Sections/TrustBadges';
import Portfolio from '../components/Sections/Portfolio';
import SocialProof from '../components/Sections/SocialProof';
import Services from '../components/Sections/Services';
import ServiceArea from '../components/Sections/ServiceArea';
import QuoteForm from '../components/Sections/QuoteForm';

export default function Home() {
  return (
    <main className="relative z-10 flex flex-col gap-0">
      <Hero />
      <TrustBadges />
      <Portfolio />
      <SocialProof />
      <Services />
      <ServiceArea />
      <QuoteForm />
    </main>
  );
}
