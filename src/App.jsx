import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Preloader from './components/Preloader';
import AnimationController from './components/AnimationController';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Home from './pages/Home';
import About from './pages/About';
import ResidentialInterior from './pages/ResidentialInterior';
import CommercialInterior from './pages/CommercialInterior';
import ClinicHospitalInterior from './pages/ClinicHospitalInterior';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';

// Scroll to top or target hash on route changes
function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services/residential" element={<ResidentialInterior />} />
      <Route path="/services/commercial" element={<CommercialInterior />} />
      <Route path="/services/clinic-hospital" element={<ClinicHospitalInterior />} />
      <Route path="/residential-interior-design" element={<ResidentialInterior />} />
      <Route path="/commercial-interior-design" element={<CommercialInterior />} />
      <Route path="/clinic-hospital-interior-design" element={<ClinicHospitalInterior />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/portfolios" element={<Portfolio />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <Preloader />
      <ScrollHandler />
      <AnimationController />
      <Header />
      <AnimatedRoutes />
      <Footer />
      <FloatingActions />
    </Router>
  );
}
