import React, { useState, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  IconButton,
  Button,
  Stack,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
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
import ViewTimelineIcon from '@mui/icons-material/ViewTimeline';
import ViewWeekIcon from '@mui/icons-material/ViewWeek';

// =================================================================================
// CHRONOLOGY OF MILESTONES TIMELINE (src/components/EvolutionTimeline.jsx):
// Milestone events array listed in reverse chronological order (2026 down to 1880).
// Edit `timelineData` array items below to add or modify hospital milestone events!
// =================================================================================
const timelineData = [
  {
    id: 17,
    year: '2026',
    text: 'Inauguration of Component Separation Unit in Blood Bank',
    icon: <BloodtypeIcon sx={{ fontSize: 20 }} />,
    tag: 'Blood Bank',
  },
  {
    id: 16,
    year: '2026',
    text: 'Inauguration of additional four floors of CEMONC Building; Bed Strength enhanced to 810',
    icon: <HotelIcon sx={{ fontSize: 20 }} />,
    tag: '810 Beds Expansion',
  },
  {
    id: 15,
    year: '2023',
    text: 'Inauguration of Mammogram',
    icon: <MedicalServicesIcon sx={{ fontSize: 20 }} />,
    tag: 'Screening',
  },
  {
    id: 14,
    year: '2021',
    text: 'Construction of Ground and 2 Floors of CEMONC Building',
    icon: <ApartmentIcon sx={{ fontSize: 20 }} />,
    tag: 'Expansion',
  },
  {
    id: 13,
    year: '2021',
    text: 'Inauguration of 100 bedded CEMONC Building by Honourable Health Minister',
    icon: <ApartmentIcon sx={{ fontSize: 20 }} />,
    tag: 'Infrastructure',
  },
  {
    id: 12,
    year: '2007',
    text: 'CEMONC & BEMONC Training Center',
    icon: <GroupsIcon sx={{ fontSize: 20 }} />,
    tag: 'Maternity Excellence',
  },
  {
    id: 11,
    year: '1984',
    text: 'Training Center for MTP and Anaesthesia for Asst. Surgeon',
    icon: <SchoolIcon sx={{ fontSize: 20 }} />,
    tag: 'Training',
  },
  {
    id: 10,
    year: '1983',
    text: 'Ultra Sonogram',
    icon: <MonitorHeartIcon sx={{ fontSize: 20 }} />,
    tag: 'Diagnostics',
  },
  {
    id: 9,
    year: '1980',
    text: 'Laparoscope, Hysteroscopy, Colposcopy',
    icon: <BiotechIcon sx={{ fontSize: 20 }} />,
    tag: 'Technology',
  },
  {
    id: 8,
    year: '1979',
    text: 'Medical Records Department',
    icon: <FolderIcon sx={{ fontSize: 20 }} />,
    tag: 'Administration',
  },
  {
    id: 7,
    year: '1970',
    text: 'Family Welfare Center',
    icon: <FamilyRestroomIcon sx={{ fontSize: 20 }} />,
    tag: 'Welfare',
  },
  {
    id: 6,
    year: '1962',
    text: 'Pre-Term Ward and NICU',
    icon: <MedicalServicesIcon sx={{ fontSize: 20 }} />,
    tag: 'Specialized Care',
  },
  {
    id: 5,
    year: '1954',
    text: 'The Bed Strength was 162',
    icon: <HotelIcon sx={{ fontSize: 20 }} />,
    tag: 'Capacity',
  },
  {
    id: 4,
    year: '1951',
    text: 'Superintendent appointed as Head of the Institute',
    icon: <PersonIcon sx={{ fontSize: 20 }} />,
    tag: 'Leadership',
  },
  {
    id: 3,
    year: '1945',
    text: 'The Hospital was handed over to the Govt of Madras by Corporation of Chennai',
    icon: <LocalHospitalIcon sx={{ fontSize: 20 }} />,
    tag: 'Govt Handover',
  },
  {
    id: 2,
    year: '1914',
    text: 'Ramasamy Mudaliar Presented the Hospital to Corporation of Madras',
    icon: <HandshakeIcon sx={{ fontSize: 20 }} />,
    tag: 'Presentation',
  },
  {
    id: 1,
    year: '1880',
    text: 'Ramasamy Mudaliar Vincity visit',
    icon: <AccountBalanceIcon sx={{ fontSize: 20 }} />,
    tag: 'Foundation',
  },
];

const EvolutionTimeline = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const scrollRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [viewMode, setViewMode] = useState('horizontal'); // 'horizontal' or 'vertical'

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="evolution"
      sx={{
        minHeight: '100vh',
        pt: { xs: '76px', md: '86px' },
        pb: { xs: 2, md: 3 },
        backgroundColor: '#FDF7FA',
        color: '#0F172A',
        fontFamily: "'Inter', sans-serif",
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
              fontFamily: "'Inter', sans-serif",
              fontSize: { xs: '0.85rem', md: '0.975rem' },
              color: '#475569',
              lineHeight: 1.5,
              maxWidth: 760,
              mb: 0,
              fontWeight: 400,
            }}
          >
            Tracing over 146 years of pioneering maternity care, infrastructure growth, and clinical excellence from 2026 back to 1880.
          </Typography>
        </Box>

        {/* Section Header Controls */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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
              CHRONOLOGY OF MILESTONES (2026 — 1880)
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} alignItems="center">
            {/* View Mode Toggle Button */}
            <Button
              variant="outlined"
              size="small"
              onClick={() => setViewMode(viewMode === 'horizontal' ? 'vertical' : 'horizontal')}
              startIcon={viewMode === 'horizontal' ? <ViewWeekIcon /> : <ViewTimelineIcon />}
              sx={{
                borderColor: '#E2E8F0',
                color: '#475569',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '0.75rem',
                borderRadius: '20px',
                px: 2,
                py: 0.6,
                textTransform: 'none',
                backgroundColor: '#FFFFFF',
                '&:hover': {
                  borderColor: '#ED018F',
                  color: '#ED018F',
                  backgroundColor: '#FDF0F7',
                },
              }}
            >
              {viewMode === 'horizontal' ? 'Vertical View' : 'Horizontal Timeline'}
            </Button>

            {viewMode === 'horizontal' && (
              <Stack direction="row" spacing={1}>
                <IconButton
                  onClick={() => handleScroll('left')}
                  sx={{
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#FFFFFF',
                    color: '#0F172A',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#ED018F',
                      color: '#FFFFFF',
                      borderColor: '#ED018F',
                    },
                  }}
                >
                  <ChevronLeftIcon />
                </IconButton>
                <IconButton
                  onClick={() => handleScroll('right')}
                  sx={{
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#FFFFFF',
                    color: '#0F172A',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#ED018F',
                      color: '#FFFFFF',
                      borderColor: '#ED018F',
                    },
                  }}
                >
                  <ChevronRightIcon />
                </IconButton>
              </Stack>
            )}
          </Stack>
        </Box>

        {/* TIMELINE RENDER MODE: HORIZONTAL vs VERTICAL */}
        {viewMode === 'horizontal' ? (
          /* Horizontal Scrolling Timeline Section */
          <Box sx={{ position: 'relative', width: '100%', py: 1 }}>
            <Box
              ref={scrollRef}
              sx={{
                display: 'flex',
                overflowX: 'auto',
                scrollBehavior: 'smooth',
                py: 2,
                px: 2,
                gap: { xs: 2.5, md: 3.5 },
                position: 'relative',
                '&::-webkit-scrollbar': {
                  height: '8px',
                },
                '&::-webkit-scrollbar-track': {
                  backgroundColor: '#E2E8F0',
                  borderRadius: '4px',
                },
                '&::-webkit-scrollbar-thumb': {
                  backgroundColor: '#ED018F',
                  borderRadius: '4px',
                },
              }}
            >
              {timelineData.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <Box
                    key={item.id}
                    sx={{
                      minWidth: { xs: 260, sm: 290, md: 310 },
                      maxWidth: { xs: 260, sm: 290, md: 310 },
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      position: 'relative',
                      zIndex: 2,
                      cursor: 'pointer',
                    }}
                    onClick={() => setActiveStep(index)}
                  >
                    {/* Top Section / Card when EVEN */}
                    <Box
                      sx={{
                        minHeight: 135,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        width: '100%',
                        mb: 1,
                        opacity: isEven ? 1 : 0,
                        pointerEvents: isEven ? 'auto' : 'none',
                        visibility: isEven ? 'visible' : 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          height: { xs: 130, md: 125 },
                          backgroundColor: '#FFFFFF',
                          borderRadius: '14px',
                          p: 2,
                          border: '1px solid',
                          borderColor: activeStep === index ? '#ED018F' : '#E2E8F0',
                          boxShadow:
                            activeStep === index
                              ? '0 12px 30px rgba(237, 1, 143, 0.18)'
                              : '0 4px 20px rgba(237, 1, 143, 0.05)',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          '&:hover': {
                            transform: 'translateY(-6px)',
                            borderColor: '#ED018F',
                            boxShadow: '0 14px 32px rgba(237, 1, 143, 0.16)',
                          },
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: '8px',
                              backgroundColor: '#FDF0F7',
                              color: '#ED018F',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {item.icon}
                          </Box>
                          <Typography
                            variant="overline"
                            sx={{
                              fontFamily: "'Manrope', sans-serif",
                              fontWeight: 800,
                              color: '#0F172A',
                              fontSize: '0.8rem',
                            }}
                          >
                            {item.year}
                          </Typography>
                        </Stack>

                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.825rem',
                            color: '#0F172A',
                            fontWeight: 600,
                            lineHeight: 1.4,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.text}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Middle Axis Container: Seamless Continuous Line Segment + Centered Dot */}
                    <Box
                      sx={{
                        width: '100%',
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        my: 0.5,
                      }}
                    >
                      {/* Horizontal Line Segment stretching 100% across item width */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: '19px',
                          left: 0,
                          right: 0,
                          height: '3px',
                          backgroundColor: '#ED018F',
                          opacity: 0.35,
                          zIndex: 1,
                        }}
                      />

                      {/* Circular Year Marker (Centered Exactly on Line) */}
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: '50%',
                          backgroundColor: '#FFFFFF',
                          border: '3px solid #ED018F',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          zIndex: 3,
                          boxShadow: '0 4px 12px rgba(237, 1, 143, 0.2)',
                          transition: 'all 0.3s ease',
                          position: 'relative',
                          '&:hover': {
                            transform: 'scale(1.15)',
                            backgroundColor: '#ED018F',
                            color: '#FFFFFF',
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            backgroundColor: '#ED018F',
                          }}
                        />
                      </Box>

                      {/* Year Label */}
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: "'Manrope', sans-serif",
                          fontWeight: 800,
                          fontSize: '0.75rem',
                          color: '#ED018F',
                          mt: 0.5,
                          zIndex: 2,
                        }}
                      >
                        {item.year}
                      </Typography>
                    </Box>

                    {/* Bottom Section / Card when ODD */}
                    <Box
                      sx={{
                        minHeight: 135,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-start',
                        width: '100%',
                        mt: 1,
                        opacity: !isEven ? 1 : 0,
                        pointerEvents: !isEven ? 'auto' : 'none',
                        visibility: !isEven ? 'visible' : 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          height: { xs: 130, md: 125 },
                          backgroundColor: '#FFFFFF',
                          borderRadius: '14px',
                          p: 2,
                          border: '1px solid',
                          borderColor: activeStep === index ? '#ED018F' : '#E2E8F0',
                          boxShadow:
                            activeStep === index
                              ? '0 12px 30px rgba(237, 1, 143, 0.18)'
                              : '0 4px 20px rgba(237, 1, 143, 0.05)',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          '&:hover': {
                            transform: 'translateY(-6px)',
                            borderColor: '#ED018F',
                            boxShadow: '0 14px 32px rgba(237, 1, 143, 0.16)',
                          },
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: '8px',
                              backgroundColor: '#FDF0F7',
                              color: '#ED018F',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {item.icon}
                          </Box>
                          <Typography
                            variant="overline"
                            sx={{
                              fontFamily: "'Manrope', sans-serif",
                              fontWeight: 800,
                              color: '#0F172A',
                              fontSize: '0.8rem',
                            }}
                          >
                            {item.year}
                          </Typography>
                        </Stack>

                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.825rem',
                            color: '#0F172A',
                            fontWeight: 600,
                            lineHeight: 1.4,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.text}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        ) : (
          /* Vertical Stacked Layout Option */
          <Box sx={{ maxWidth: 800, mx: 'auto', py: 4 }}>
            {timelineData.map((item, index) => (
              <Box
                key={item.id}
                sx={{
                  display: 'flex',
                  gap: 3,
                  pb: 4,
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
                {/* Year Marker */}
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
                      fontSize: '0.7rem',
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
                    p: 3,
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 20px rgba(237, 1, 143, 0.05)',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: '#ED018F',
                      boxShadow: '0 8px 24px rgba(237, 1, 143, 0.12)',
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
                      fontFamily: "'Inter', sans-serif",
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
        )}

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
              fontFamily: "'Inter', sans-serif",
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
