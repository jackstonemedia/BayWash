import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import TrustBadges from "./components/Sections/TrustBadges";
import SocialProof from './components/Sections/SocialProof';
import Portfolio from './components/Sections/Portfolio';
import Services from './components/Sections/Services';
import ServiceArea from './components/Sections/ServiceArea';
import QuoteForm from './components/Sections/QuoteForm';
import PortfolioPage from './pages/PortfolioPage';
import ResidentialPage from './pages/ResidentialPage';
import CommercialPage from './pages/CommercialPage';

const Home: React.FC = () => {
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
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="relative min-h-screen selection:bg-blue-500 selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/residential" element={<ResidentialPage />} />
          <Route path="/commercial" element={<CommercialPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
