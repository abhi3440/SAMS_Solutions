import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TrustedClients from './components/TrustedClients';
import GrowthApproach from './components/GrowthApproach';
import ClientLogos from './components/ClientLogos';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Portfolio from './components/Portfolio';
import PortfolioPage from './pages/PortfolioPage';

function App() {
  return (
    <Router>
      <div className="font-inter text-gray-800 overflow-x-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Services />
              <TrustedClients />
              <GrowthApproach />
              <Portfolio />
              <ClientLogos />
              <Contact />
            </main>
          } />
          <Route path="/portfolio" element={<PortfolioPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;