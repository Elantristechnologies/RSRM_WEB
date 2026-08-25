import React from 'react';
import { Box } from '@mui/material';

// =================================================================================
// HOME PAGE COMPONENT MAP & SECTION GUIDE:
// =================================================================================
// 1. <Navbar />                 --> Top Header & Navigation Links (src/components/Navbar.jsx)
// 2. <Hero />                   --> Hero Banner, Main Title, Tagline & Stats Bar (src/components/Hero.jsx)
// 3. <AboutDepartment />        --> Department History & Founder Portrait (src/components/AboutDepartment.jsx)
// 4. <LogoVideoSection />        --> Combined Logo Badge (Left) & YouTube Overview Video (Right) (src/components/LogoVideoSection.jsx)
// 5. <EvolutionTimeline />      --> Chronology of Milestones (1880 - 2026) (src/components/EvolutionTimeline.jsx)
// 6. <ClinicalServices />       --> 20 Clinical Care Cards, Floor Map & Govt Schemes (src/components/ClinicalServices.jsx)
// 7. <FacultyCarousel />        --> Professors & Doctors Carousel + Popup Details (src/components/FacultyCarousel.jsx)
// 8. <AcademicsResearchBanner />--> Academic Courses (MD, MS, DGO, DCH) & Research (src/components/AcademicsResearchBanner.jsx)
// 9. <GalleryContact />        --> Photo Gallery Grid, Location Map & Emergency Contact (src/components/GalleryContact.jsx)
// 10. <Footer />                --> Website Footer, Quick Links & Copyright (src/components/Footer.jsx)
// =================================================================================

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutDepartment from '../components/AboutDepartment';
import LogoVideoSection from '../components/LogoVideoSection';
import EvolutionTimeline from '../components/EvolutionTimeline';
import ClinicalServices from '../components/ClinicalServices';
import FacultyCarousel from '../components/FacultyCarousel';
import AcademicsResearchBanner from '../components/AcademicsResearchBanner';
import GalleryContact from '../components/GalleryContact';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <Box sx={{ width: '100%', overflowX: 'hidden', backgroundColor: '#FFFFFF' }}>
      {/* SECTION 1: Top Navigation Bar */}
      <Navbar />

      {/* SECTION 2: Hero Header & Banner */}
      <Hero />

      {/* SECTION 3: About Department & Founder Profile */}
      <AboutDepartment />

      {/* SECTION 4: Combined Hospital Logo Badge (Left) & YouTube Video (Right) */}
      <LogoVideoSection />

      {/* SECTION 5: Chronology of Milestones Timeline (2026 - 1880) */}
      <EvolutionTimeline />

      {/* SECTION 7: Clinical Services, Interactive Floor Map & Govt Schemes */}
      <ClinicalServices />

      {/* SECTION 8: Faculty & Professors Carousel with Popup Modal */}
      <FacultyCarousel />

      {/* SECTION 9: Academic Programmes & Research Overview */}
      <AcademicsResearchBanner />

      {/* SECTION 10: Photo Gallery Grid & Contact Details */}
      <GalleryContact />

      {/* SECTION 11: Website Footer */}
      <Footer />
    </Box>
  );
};

export default HomePage;
