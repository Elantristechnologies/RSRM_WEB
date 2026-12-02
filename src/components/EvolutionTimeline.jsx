import React from 'react';
import {
  Box,
  Container,
  Typography,
  Stack,
  Chip,
} from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import ApartmentIcon from '@mui/icons-material/Apartment';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import HandshakeIcon from '@mui/icons-material/Handshake';
import PersonIcon from '@mui/icons-material/Person';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import FolderIcon from '@mui/icons-material/Folder';
import BiotechIcon from '@mui/icons-material/Biotech';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import SchoolIcon from '@mui/icons-material/School';
import GroupsIcon from '@mui/icons-material/Groups';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

// =================================================================================
// CHRONOLOGY OF MILESTONES TIMELINE (src/components/EvolutionTimeline.jsx):
// Milestone events arranged in chronological order (1880 to 2026).
// =================================================================================
const timelineData = [
  {
    id: 1,
    year: '1880',
    text: 'Ramasamy Mudaliar Vincity visit; Hospital founded at Monegar Choultry Road',
    icon: <AccountBalanceIcon sx={{ fontSize: 20 }} />,
    tag: 'Foundation',
  },
  {
    id: 2,
    year: '1914',
    text: 'Ramasamy Mudaliar Presented the Hospital to Corporation of Madras',
    icon: <HandshakeIcon sx={{ fontSize: 20 }} />,
    tag: 'Philanthropy',
  },
  {
    id: 3,
    year: '1945',
    text: 'The Hospital was handed over to the Govt of Madras by Corporation of Chennai.',
    icon: <ApartmentIcon sx={{ fontSize: 20 }} />,
    tag: 'Govt Handover',
  },
  {
    id: 4,
    year: '1954',
    text: 'The Bed Strength was 162',
    icon: <HotelIcon sx={{ fontSize: 20 }} />,
    tag: 'Capacity',
  },
  {
    id: 5,
    year: '1962',
    text: 'Pre-Term Ward and NICU',
    icon: <PersonIcon sx={{ fontSize: 20 }} />,
    tag: 'Neonatal Care',
  },
  {
    id: 6,
    year: '1970',
    text: 'Family Welfare Center',
    icon: <FamilyRestroomIcon sx={{ fontSize: 20 }} />,
    tag: 'Community Health',
  },
  {
    id: 7,
    year: '1979',
    text: 'Medical Records Department',
    icon: <FolderIcon sx={{ fontSize: 20 }} />,
    tag: 'Administration',
  },
  {
    id: 8,
    year: '1980',
    text: 'Laparoscope, Hysteroscopy, Colposcopy',
    icon: <BiotechIcon sx={{ fontSize: 20 }} />,
    tag: 'Advancement',
  },
  {
    id: 9,
    year: '1983',
    text: 'Ultra Sonogram',
    icon: <MonitorHeartIcon sx={{ fontSize: 20 }} />,
    tag: 'Diagnostics',
  },
  {
    id: 10,
    year: '1984',
    text: 'ICMR',
    icon: <BiotechIcon sx={{ fontSize: 20 }} />,
    tag: 'Research',
  },
  {
    id: 11,
    year: '1984',
    text: 'Training Center for MTP and Anaesthesia for Asst. Surgeon',
    icon: <SchoolIcon sx={{ fontSize: 20 }} />,
    tag: 'Training',
  },
  {
    id: 12,
    year: '2007',
    text: 'CEMONC & BEMONC Training Center',
    icon: <GroupsIcon sx={{ fontSize: 20 }} />,
    tag: 'Maternity Excellence',
  },
  {
    id: 14,
    year: '2021',
    text: 'Construction of Ground , First and Second Floors of CEMONC Building , Additional 100 Beds (From 510 to 610)',
    icon: <ApartmentIcon sx={{ fontSize: 20 }} />,
    tag: 'Expansion',
  },
  {
    id: 16,
    year: '2022',
    text: 'Installation of Liquid Oxygen Plant 4KL',
    icon: <MedicalServicesIcon sx={{ fontSize: 20 }} />,
    tag: 'Oxygen Infrastructure',
  },
  {
    id: 15,
    year: '2023',
    text: 'Inauguration of Mammogram',
    icon: <MedicalServicesIcon sx={{ fontSize: 20 }} />,
    tag: 'Screening',
  },
  {
    id: 17,
    year: '2025',
    text: 'Renovation of old Building ',
    icon: <HotelIcon sx={{ fontSize: 20 }} />,
    tag: 'Modernization',
  },
  {
    id: 18,
    year: '2026',
    text: 'Additional four floors of CEMONC Building; Bed Strength enhanced to 810 (f rom TO 810) , New CEMONC Annexe Building ',
    icon: <HotelIcon sx={{ fontSize: 20 }} />,
    tag: '810 Beds Expansion',
  },
  {
    id: 19,
    year: '2026',
    text: 'Inauguration of Component Separation Unit in Blood Bank',
    icon: <BloodtypeIcon sx={{ fontSize: 20 }} />,
    tag: 'Blood Bank',
  },
];

const EvolutionTimeline = () => {
  return (
    <Box
      id="evolution"
      sx={{
        minHeight: '100vh',
        pt: { xs: '76px', md: '86px' },
        pb: { xs: 2, md: 3 },
        backgroundColor: '#FDF7FA',
        color: '#0F172A',
        fontFamily: '"Inter", sans-serif',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
        {/* Hero Section Header */}
        <Box sx={{ mb: { xs: 2, md: 2.5 } }}>
          <Typography
            variant="overline"
            sx={{
              color: '#ED018F',
              fontWeight: 800,
              letterSpacing: '0.18em',
              fontSize: { xs: '0.85rem', sm: '0.95rem' },
              display: 'block',
              mb: 0.8,
            }}
          >
            OUR HERITAGE & JOURNEY
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Times New Roman", Times, serif',
              fontWeight: 800,
              fontSize: { xs: '1.75rem', sm: '2.1rem', md: '2.6rem' },
              lineHeight: 1.15,
              color: '#1F2A44',
              letterSpacing: '-0.02em',
              mb: 1,
              maxWidth: 900,
            }}
          >
            Evolution of Govt RSRM Lying-in Hospital
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontSize: { xs: '0.85rem', md: '0.975rem' },
              color: '#475569',
              lineHeight: 1.5,
              maxWidth: 760,
              mb: 0,
              fontWeight: 400,
            }}
          >
            Tracing over 146 years of pioneering maternity care, infrastructure growth, and clinical excellence from 1880 to 2026.
          </Typography>
        </Box>

        {/* Section Sub-heading Badge */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            mb: 3,
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#ED018F',
            }}
          />
          <Typography
            variant="overline"
            sx={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 800,
              color: '#ED018F',
              letterSpacing: '0.1em',
              fontSize: '0.8rem',
            }}
          >
            CHRONOLOGY OF MILESTONES (1880 — 2026)
          </Typography>
        </Box>

        {/* ── VERTICAL STACKED TIMELINE (1880 to 2026) ── */}
        <Box sx={{ maxWidth: 840, mx: 'auto', py: 2, width: '100%' }}>
          {timelineData.map((item, index) => (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                gap: 3,
                pb: 3.5,
                position: 'relative',
                '&:before':
                  index < timelineData.length - 1
                    ? {
                        content: '""',
                        position: 'absolute',
                        left: '20px',
                        top: '40px',
                        bottom: 0,
                        width: '2px',
                        backgroundColor: '#ED018F',
                        opacity: 0.3,
                      }
                    : {},
              }}
            >
              {/* Year Marker Badge */}
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '3px solid #ED018F',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(237, 1, 143, 0.15)',
                  zIndex: 2,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 800,
                    color: '#ED018F',
                    fontSize: '0.72rem',
                  }}
                >
                  {item.year.slice(-2)}
                </Typography>
              </Box>

              {/* Milestone Card */}
              <Box
                sx={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  p: 2.5,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 4px 20px rgba(237, 1, 143, 0.05)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '#ED018F',
                    boxShadow: '0 8px 24px rgba(237, 1, 143, 0.12)',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 800,
                      color: '#ED018F',
                      fontSize: '1rem',
                    }}
                  >
                    {item.year}
                  </Typography>
                  <Chip
                    label={item.tag}
                    size="small"
                    sx={{
                      backgroundColor: '#FDF0F7',
                      color: '#ED018F',
                      fontWeight: 600,
                      fontSize: '0.7rem',
                    }}
                  />
                </Stack>
                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: '"Inter", sans-serif',
                    color: '#0F172A',
                    fontWeight: 500,
                    fontSize: '0.95rem',
                    lineHeight: 1.5,
                  }}
                >
                  {item.text}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Footer Line */}
        <Box
          sx={{
            mt: 2,
            pt: 2,
            borderTop: '1px solid #E2E8F0',
            textAlign: 'center',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontFamily: '"Inter", sans-serif',
              color: '#64748B',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Govt RSRM Lying-in Hospital, Royapuram, Chennai — Department of Obstetrics & Gynaecology
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default EvolutionTimeline;