// =================================================================================
// HISTORY OF RSRM LYING-IN HOSPITAL PAGE (src/pages/HistoryPage.jsx)
// Theme: Deep Royal Purple (#3D1856) & Vibrant Pink (#ED018F / #C0298F)
// Exact verbatim content from official historical documents.
// Features Clean Vertical Chronicle Timeline
// =================================================================================
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
} from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// Milestone icons
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import HandshakeIcon from '@mui/icons-material/Handshake';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import HotelIcon from '@mui/icons-material/Hotel';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import FolderIcon from '@mui/icons-material/Folder';
import BiotechIcon from '@mui/icons-material/Biotech';
import PersonIcon from '@mui/icons-material/Person';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import SchoolIcon from '@mui/icons-material/School';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import VerifiedIcon from '@mui/icons-material/Verified';
import GroupsIcon from '@mui/icons-material/Groups';
import ApartmentIcon from '@mui/icons-material/Apartment';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SuperintendentsListSection from '../components/SuperintendentsListSection';

// Image assets
import founderImg from '../assets/Picture1.png';

// Background image for Hero Header (matching ServicesPage.jsx & NewsEventsPage.jsx)
const HERO_BG = 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1600&q=80';

// Catchment areas served in North Madras (from document)
const northMadrasAreas = [
  'Royapuram',
  'Kalmandapam',
  'Washermanpet',
  'George Town',
  'Tondiarpet',
  'Thiruvottiyur',
  'Kaladipet',
];

// Corporation Superintendents (from document)
const superintendents = [
  { id: '1', name: 'Dr. A.L. Mudaliar' },
  { id: '2', name: 'Dr. Lt. Col. V. Mahadevan' },
  { id: '3', name: 'Dr. Venkatagiri' },
  { id: '4', name: 'Dr. A.P. Kuriappan' },
];

// THE CHRONICLE OF GOVT RSRM HOSPITAL (Updated with Home Page Milestones 1880 – 2026)
const chronicleEvents = [
  {
    id: 1,
    year: '1880',
    event: 'Ramasamy Mudaliar Vincity visit; Hospital founded at Monegar Choultry Road',
    icon: <AccountBalanceIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 2,
    year: '1914',
    event: 'Ramasamy Mudaliar Presented the Hospital to Corporation of Madras',
    icon: <HandshakeIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 3,
    year: '1945',
    event: 'The Hospital was handed over to the Govt of Madras by Corporation of Chennai.',
    icon: <ApartmentIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 4,
    year: '1954',
    event: 'The Bed Strength was 162',
    icon: <HotelIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 5,
    year: '1962',
    event: 'Pre-Term Ward and NICU',
    icon: <PersonIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 6,
    year: '1970',
    event: 'Family Welfare Center',
    icon: <FamilyRestroomIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 7,
    year: '1979',
    event: 'Medical Records Department',
    icon: <FolderIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 8,
    year: '1980',
    event: 'Laparoscope, Hysteroscopy, Colposcopy',
    icon: <BiotechIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 9,
    year: '1983',
    event: 'Ultra Sonogram',
    icon: <MonitorHeartIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 10,
    year: '1984',
    event: 'ICMR',
    icon: <BiotechIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 11,
    year: '1984',
    event: 'Training Center for MTP and Anaesthesia for Asst. Surgeon',
    icon: <SchoolIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 12,
    year: '2007',
    event: 'CEMONC & BEMONC Training Center',
    icon: <GroupsIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 14,
    year: '2021',
    event: 'Construction of Ground, First and Second Floors of CEMONC Building, Additional 100 Beds (From 510 to 610)',
    icon: <ApartmentIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 16,
    year: '2022',
    event: 'Installation of Liquid Oxygen Plant 4KL',
    icon: <MedicalServicesIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 15,
    year: '2023',
    event: 'Inauguration of Mammogram',
    icon: <MedicalServicesIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 17,
    year: '2025',
    event: 'Renovation of old Building',
    icon: <HotelIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 18,
    year: '2026',
    event: 'Additional four floors of CEMONC Building; Bed Strength enhanced to 810, New CEMONC Annexe Building',
    icon: <HotelIcon sx={{ fontSize: 18 }} />,
  },
  {
    id: 19,
    year: '2026',
    event: 'Inauguration of Component Separation Unit in Blood Bank',
    icon: <BloodtypeIcon sx={{ fontSize: 18 }} />,
  },
];

const HistoryPage = () => {
  return (
    <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
      {/* Top Fixed Header Navigation */}
      <Navbar />

      {/* Main Container Spaced below Fixed Navbar */}
      <Box sx={{ pt: { xs: 7, md: 8 } }}>
        {/* Page Hero Header Banner */}
        <Box
          sx={{
            position: 'relative',
            py: { xs: 2.2, md: 2.8 },
            px: { xs: 2.5, sm: 4, md: 6 },
            background: 'linear-gradient(135deg, rgba(162, 50, 126, 0.92) 0%, rgba(188, 44, 140, 0.88) 100%)',
            color: '#1F2A44',
            textAlign: 'center',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(162, 50, 126, 0.2)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${HERO_BG})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.25,
              mixBlendMode: 'luminosity',
              pointerEvents: 'none',
            },
          }}
        >
          <Container maxWidth={false} disableGutters sx={{ position: 'relative', zIndex: 2, px: { xs: 2.5, sm: 4, md: 6, lg: 7 } }}>
            <Typography
              variant="h1"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 900,
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.4rem' },
                lineHeight: 1.15,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                mb: 0.3,
                color: '#1F2A44',
                textShadow: '0 1px 2px rgba(255,255,255,0.2)',
              }}
            >
              HISTORY OF RSRM LYING-IN HOSPITAL
            </Typography>

            {/* Breadcrumbs */}
            <Typography
              variant="body2"
              sx={{
                fontSize: { xs: '0.8rem', sm: '0.875rem' },
                fontWeight: 700,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
              }}
            >
              <Link to="/" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                Home
              </Link>
              <Box component="span" sx={{ opacity: 0.85 }}>›</Box>
              <Box component="span" sx={{ color: '#FFFFFF', fontWeight: 800 }}>
                History
              </Box>
            </Typography>
          </Container>
        </Box>

        {/* ── FULL WIDTH BODY CONTAINER ── */}
        <Container
          maxWidth={false}
          disableGutters
          sx={{
            px: { xs: 2.5, sm: 4, md: 6, lg: 7 },
            width: '100%',
            py: { xs: 3.5, md: 5 },
          }}
        >

          {/* ══════════════════════════════════════════════════════════════════
              SECTION 1: FOUNDER PORTRAIT (LEFT) & NARRATIVE (RIGHT) SIDE-BY-SIDE
              ══════════════════════════════════════════════════════════════════ */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3.5, md: 4 },
              mb: 4,
              borderRadius: '16px',
              backgroundColor: '#FAFAFC',
              border: '1.5px solid rgba(61, 24, 86, 0.08)',
              width: '100%',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: 'flex-start',
                gap: { xs: 3, md: 4 },
                width: '100%',
              }}
            >
              {/* LEFT COLUMN: Founder Portrait */}
              <Box
                sx={{
                  flex: { xs: '1 1 auto', md: '0 0 280px', lg: '0 0 310px' },
                  width: { xs: '100%', md: 280, lg: 310 },
                  maxWidth: 320,
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    aspectRatio: '481 / 646',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 12px 28px rgba(31, 42, 68, 0.16)',
                    border: '2px solid rgba(237, 1, 143, 0.25)',
                    backgroundColor: '#1F2A44',
                    position: 'relative',
                  }}
                >
                  <Box
                    component="img"
                    src={founderImg}
                    alt="Raja Sir Ramasamy Mudaliar"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 1.5,
                      background: 'linear-gradient(to top, rgba(31, 42, 68, 0.95), transparent)',
                      color: '#FFFFFF',
                      textAlign: 'center',
                    }}
                  >
                    <Typography sx={{ fontWeight: 800, fontSize: '0.9rem' }}>
                      Raja Sir Ramasamy Mudaliar
                    </Typography>
                    <Typography sx={{ fontSize: '0.72rem', color: '#ED018F', fontWeight: 700 }}>
                      FOUNDER (1880)
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* RIGHT COLUMN: Narrative */}
              <Box sx={{ flex: 1, minWidth: 0, width: '100%' }}>
                <Typography
                  variant="overline"
                  sx={{
                    color: '#ED018F',
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    fontSize: '0.8rem',
                    display: 'block',
                    mb: 0.5,
                  }}
                >
                  FOUNDATION (1880)
                </Typography>

                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"Times New Roman", Times, serif',
                    fontWeight: 800,
                    fontSize: { xs: '1.5rem', sm: '1.9rem', md: '2.1rem' },
                    color: '#1F2A44',
                    lineHeight: 1.25,
                    mb: 2,
                  }}
                >
                  History of RSRM Lying-in Hospital
                </Typography>

                <Typography
                  sx={{
                    color: '#3A3845',
                    fontSize: { xs: '0.95rem', sm: '1.02rem' },
                    lineHeight: 1.85,
                    textAlign: 'justify',
                    mb: 2.5,
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  This hospital by name denotes was founded by Raja Sir Ramasamy Mudaliar in the year 1880. It is reliably reported that while Sir Ramasamy Mudaliar was passing towards Thiruvottriur one day through the Vicinity, he saw an impoverished women in advanced stage of pregnancy lying on the road side, surrounded by a group of labourers and seeing her pitiable condition, the great philanthropist as he was, decided to build a hospital in this locality to help and relive the sufferings of the poor labourers. So, he built the original Government RSRM Hospital at Monegar choultry Road in 1880. Later 1914, he presented the hospital to the corporation of Madras catering to the medical needs of the Labour Class and the Poorer Class of the population and it caters to the needs of patient residing, in the following areas of North Madras.
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* ══════════════════════════════════════════════════════════════════
              SECTION 2: CORPORATION HANDOVER (1945) & SUPERINTENDENTS
              ══════════════════════════════════════════════════════════════════ */}
          <Paper
            id="superintendents"
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3.5, md: 4 },
              mb: 4,
              borderRadius: '16px',
              backgroundColor: '#FAFAFC',
              border: '1.5px solid rgba(61, 24, 86, 0.08)',
              width: '100%',
              scrollMarginTop: '90px',
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: '#ED018F',
                fontWeight: 800,
                letterSpacing: '0.14em',
                fontSize: '0.8rem',
                display: 'block',
                mb: 0.5,
              }}
            >
              ADMINISTRATION UNDER THE CORPORATION
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 800,
                fontSize: { xs: '1.35rem', sm: '1.7rem' },
                color: '#1F2A44',
                mb: 1.5,
              }}
            >
              Hospital Superintendents During the Corporation Years
            </Typography>

            <Typography
              sx={{
                color: '#3A3845',
                fontSize: { xs: '0.95rem', sm: '1.02rem' },
                lineHeight: 1.85,
                mb: 2.5,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              The Original Hospital was handed over to the Government of Madras by The Corporation in the year 1945. During the years under the corporation, the following persons were the Superintendents.
            </Typography>

            {/* 4 Superintendents Evenly Distributed Across 100% Full Width */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(4, 1fr)',
                },
                gap: 2,
                width: '100%',
              }}
            >
              {superintendents.map((doc) => (
                <Box
                  key={doc.id}
                  sx={{
                    p: 2,
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1.5px solid rgba(61, 24, 86, 0.1)',
                    borderLeft: '4px solid #ED018F',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '8px',
                      backgroundColor: '#3D1856',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      flexShrink: 0,
                    }}
                  >
                    {doc.id}
                  </Box>
                  <Typography
                    sx={{
                      fontFamily: '"Times New Roman", Times, serif',
                      fontWeight: 700,
                      fontSize: '1.02rem',
                      color: '#1F2A44',
                      lineHeight: 1.25,
                    }}
                  >
                    {doc.name}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Scroll down to 47 Superintendents Roll of Honor */}
            <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid rgba(61, 24, 86, 0.08)', display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                onClick={() => {
                  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }}
                variant="outlined"
                endIcon={<ChevronRightIcon />}
                sx={{
                  borderColor: '#ED018F',
                  color: '#ED018F',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  fontFamily: '"Inter", sans-serif',
                  borderRadius: '20px',
                  px: 2.5,
                  py: 0.8,
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#ED018F',
                    color: '#FFFFFF',
                    borderColor: '#ED018F',
                  },
                }}
              >
                View Complete Historical Roll of Honor (47 Superintendents: 1951 – Present) ↓
              </Button>
            </Box>
          </Paper>

          {/* ══════════════════════════════════════════════════════════════════
              SECTION 3: BED STRENGTH & STAFF EXPANSION
              ══════════════════════════════════════════════════════════════════ */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3.5, md: 4 },
              mb: 4,
              borderRadius: '16px',
              backgroundColor: '#FAFAFC',
              border: '1.5px solid rgba(61, 24, 86, 0.08)',
              width: '100%',
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: '#ED018F',
                fontWeight: 800,
                letterSpacing: '0.14em',
                fontSize: '0.8rem',
                display: 'block',
                mb: 0.5,
              }}
            >
              HOSPITAL EXPANSION & STAFF STRENGTH
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 800,
                fontSize: { xs: '1.35rem', sm: '1.7rem' },
                color: '#1F2A44',
                mb: 1.5,
              }}
            >
              Bed Strength & Infrastructure Progression
            </Typography>

            <Typography
              sx={{
                color: '#3A3845',
                fontSize: { xs: '0.95rem', sm: '1.02rem' },
                lineHeight: 1.9,
                textAlign: 'justify',
                fontFamily: '"Inter", sans-serif',
              }}
            >
              The bed strength when Government took over the hospital was 74 and the total staff was 46 including one Civil Surgeon and two Assistant Surgeons. In 1944, the bed strength was increased from 74 to 100 and again in 1954, it was increased to 162. The foundation of the new building was laid on 25.01.1951 by the Honourable Chief Minister, Sri. P.S. Kumarasamy Raja. In 1955, the hospital was moved from Monegar Choultry Road, to the newly constructed buildings on Cemetery Road, Royapuram, with the bed strength of 275. The bed strength was increased from 275 to 400 in the year 1974 when 2 additional units were created. But the average number of in patients in 1978 is 550.In 1979, the bed strength is 426 and the total staff were 362 including 6 Civil Surgeons and 22 Assistant Surgeons. In the year 1989 the bed strength increased to 510 with staff strength of 562.
            </Typography>
          </Paper>

          {/* ══════════════════════════════════════════════════════════════════
              SECTION 4: THE CHRONICLE OF GOVT RSRM HOSPITAL (Vertical Timeline)
              ══════════════════════════════════════════════════════════════════ */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3.5, md: 4.5 },
              borderRadius: '16px',
              backgroundColor: '#FAFAFC',
              border: '1.5px solid rgba(61, 24, 86, 0.08)',
              width: '100%',
              overflow: 'hidden',
            }}
          >
            {/* Timeline Header */}
            <Box sx={{ mb: 3.5 }}>
              <Typography
                variant="overline"
                sx={{
                  color: '#ED018F',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  fontSize: '0.8rem',
                  display: 'block',
                  mb: 0.3,
                }}
              >
                CHRONOLOGICAL MILESTONES (1880–2023)
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: '"Times New Roman", Times, serif',
                  fontWeight: 900,
                  fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.1rem' },
                  color: '#1F2A44',
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                }}
              >
                THE CHRONICLE OF GOVT RSRM HOSPITAL
              </Typography>
            </Box>

            {/* Vertical Continuous Timeline */}
            <Box sx={{ maxWidth: 860, mx: 'auto', py: 2 }}>
              {chronicleEvents.map((item, index) => (
                <Box
                  key={item.id}
                  sx={{
                    display: 'flex',
                    gap: 2.5,
                    pb: 3,
                    position: 'relative',
                    '&:before':
                      index < chronicleEvents.length - 1
                        ? {
                            content: '""',
                            position: 'absolute',
                            left: '20px',
                            top: '40px',
                            bottom: 0,
                            width: '2px',
                            backgroundColor: '#ED018F',
                            opacity: 0.35,
                          }
                        : {},
                  }}
                >
                  {/* Circle Node */}
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      border: '2px solid #ED018F',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 2,
                      flexShrink: 0,
                      boxShadow: '0 4px 12px rgba(237, 1, 143, 0.15)',
                      color: '#ED018F',
                    }}
                  >
                    {item.icon}
                  </Box>

                  {/* Card Content */}
                  <Box
                    sx={{
                      flex: 1,
                      p: 2,
                      backgroundColor: '#FFFFFF',
                      borderRadius: '12px',
                      border: '1px solid rgba(61, 24, 86, 0.1)',
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      gap: 1.5,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        borderColor: '#ED018F',
                        backgroundColor: '#FDF0F7',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        minWidth: 70,
                        py: 0.4,
                        px: 1.2,
                        borderRadius: '8px',
                        backgroundColor: '#3D1856',
                        color: '#FFFFFF',
                        textAlign: 'center',
                        fontWeight: 800,
                        fontSize: '0.88rem',
                        flexShrink: 0,
                      }}
                    >
                      {item.year}
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 600,
                        fontSize: '0.94rem',
                        color: '#1F2A44',
                      }}
                    >
                      {item.event}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>

        </Container>
      </Box>

      {/* ── HOSPITAL SUPERINTENDENTS LIST SECTION AT END OF HISTORY PAGE ── */}
      <SuperintendentsListSection />

      {/* Website Footer */}
      <Footer />
    </Box>
  );
};

export default HistoryPage;