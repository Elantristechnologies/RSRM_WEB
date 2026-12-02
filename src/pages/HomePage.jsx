import React from 'react';
import { Box } from '@mui/material';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutDepartment from '../components/AboutDepartment';
import LogoVideoSection from '../components/LogoVideoSection';
import EvolutionTimeline from '../components/EvolutionTimeline';
import ClinicalServices from '../components/ClinicalServices';
import FacultyCarousel from '../components/FacultyCarousel';
import AcademicsResearchBanner from '../components/AcademicsResearchBanner';
import NewsAndEvents from '../components/NewsAndEvents';
import PublicAwareness from '../components/PublicAwareness';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <Box sx={{ width: '100%', overflowX: 'hidden', backgroundColor: '#FFFFFF' }}>
      {/* 1. Top Fixed Navigation Bar */}
      <Navbar />

      {/* 2. Hero Header & Hospital Background Banner */}
      <Hero />

      {/* 3. About Department & Founder Profile */}
      <AboutDepartment />

      {/* 4. Combined Logo Badge & YouTube Video */}
      <LogoVideoSection />

      {/* 5. Chronology of Milestones Timeline (1880 - 2026) */}
      <EvolutionTimeline />

      {/* 6. Clinical Services, Interactive Floor Map & Schemes */}
      <ClinicalServices />

      {/* 7. Faculty & Doctors Carousel with Popup Details */}
      <FacultyCarousel />

      {/* 8. Academic Programmes & Research Overview */}
      <AcademicsResearchBanner />

      {/* 9. News, Announcements & Hospital Upgrades */}
      <NewsAndEvents />

      {/* 10. Public Awareness & Amma Canteen Facilities */}
      <PublicAwareness />

      {/* 11. Website Footer, Location Map & Quick Links */}
      <Footer />
    </Box>
  );
};

export default HomePage;