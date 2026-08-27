// =================================================================================
// NEWS & EVENTS PAGE (src/pages/NewsEventsPage.jsx):
// Dedicated page for Hospital News, Announcements, and Ongoing Construction Projects.
// Includes the "CONSTRUCTION UNDER PROCESS" section with Civil, Electrical & Vada Chennai Valarchi Thittam projects.
// =================================================================================
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Chip,
  Button,
  Divider,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import ConstructionIcon from '@mui/icons-material/Construction';
import EngineeringIcon from '@mui/icons-material/Engineering';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import CampaignIcon from '@mui/icons-material/Campaign';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Background image for News Hero Header
const NEWS_HERO_BG = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80';

// =================================================================================
// CONSTRUCTION PROJECTS DATASET ARRAY:
// Add, edit, or update ongoing infrastructure construction projects here!
// =================================================================================
export const constructionProjects = [
  {
    id: 1,
    title: 'Repair and Renovation of Civil and Electrical Works in the Old Building',
    category: 'CIVIL & ELECTRICAL RENOVATION',
    status: 'Work In Progress',
    tagColor: '#ED018F',
    description: 'Comprehensive structural restoration, modern wiring upgrade, energy-efficient LED lighting, ventilation improvements, and heritage preservation across historical wards in the Old Hospital Block.',
    highlights: [
      'Structural reinforcement & roof waterproofing',
      'Complete replacement of legacy electrical wiring & distribution panels',
      'Installation of modern LED surgical fixtures and emergency UPS backup',
      'Renovation of patient wards and doctor duty rooms',
    ],
  },
  {
    id: 2,
    title: 'Vada Chennai Valarchi Thittam – Block A and Block B',
    category: 'INFRASTRUCTURE DEVELOPMENT SCHEME',
    status: 'Under Execution',
    tagColor: '#C0298F',
    description: 'Special North Chennai Development Scheme (Vada Chennai Valarchi Thittam) for state-of-the-art multi-storey maternal & child healthcare infrastructure - Block A and Block B.',
    highlights: [
      'Construction of high-tech modern maternity operation theaters',
      'Advanced neonatal ICU & pediatric intensive care facilities',
      'Dedicated Outpatient (OPD) counters & automated registration bays',
      'Eco-friendly solar panel integration & rainwater harvesting systems',
    ],
  },
];

// Additional Hospital News & Event Announcements
export const generalNewsItems = [
  {
    id: 101,
    title: 'Breastfeeding Awareness & Maternal Nutrition Workshop',
    date: 'August 18, 2026',
    category: 'AWARENESS CAMPAIGN',
    summary: 'Department of Obstetrics & Gynaecology conducted interactive sessions for antenatal mothers on optimal infant nutrition and post-natal care.',
  },
  {
    id: 102,
    title: 'State-of-the-Art Digital Ultrasound Diagnostic Suite Inauguration',
    date: 'July 25, 2026',
    category: 'FACILITY UPGRADE',
    summary: 'High-resolution 4D color Doppler ultrasound machines installed in Radiology OPD to enhance early fetal anomaly screening accuracy.',
  },
  {
    id: 103,
    title: 'CME Academic Seminar on High-Risk Obstetrics Management',
    date: 'June 14, 2026',
    category: 'ACADEMIC EVENT',
    summary: 'Distinguished senior gynecologists & faculty presented clinical protocols for managing severe preeclampsia and postpartum hemorrhage.',
  },
];

const NewsEventsPage = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#FAFAFC', display: 'flex', flexDirection: 'column' }}>
      {/* Top Fixed Header Navbar */}
      <Navbar />

      {/* Main Content Area Spaced from Top Fixed Navbar */}
      <Box sx={{ pt: { xs: 7, md: 8 } }}>
        {/* Page Hero Banner - Compact Sleek Height */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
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
              backgroundImage: `url(${NEWS_HERO_BG})`,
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
              NEWS & EVENTS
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
                News & Events
              </Box>
            </Typography>
          </Container>
        </Box>

        {/* Main Body Container */}
        <Container maxWidth={false} disableGutters sx={{ pt: { xs: 2, md: 2.5 }, pb: { xs: 5, md: 8 }, px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
          
          {/* ==================================================================== */}
          {/* SECTION 1: CONSTRUCTION UNDER PROCESS (Featured Request Section) */}
          {/* ==================================================================== */}
          <Box sx={{ mb: { xs: 6, md: 9 } }}>
            
            {/* Section Header matching ResearchPage 3-tier heading & color style */}
            <Box sx={{ textAlign: 'center', mb: { xs: 2.5, md: 3.5 } }}>
              <Typography
                variant="overline"
                sx={{
                  color: '#ED018F',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  fontSize: { xs: '0.72rem', sm: '0.8rem' },
                  display: 'block',
                  mb: 0.3,
                }}
              >
                HOSPITAL INFRASTRUCTURE & DEVELOPMENTS
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: '"Times New Roman", Times, serif',
                  fontWeight: 800,
                  color: '#1F2A44',
                  fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' },
                  lineHeight: 1.15,
                  mb: 0.5,
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                }}
              >
                CONSTRUCTION UNDER PROCESS
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#5C5A66',
                  fontWeight: 500,
                  fontSize: { xs: '0.78rem', md: '0.85rem' },
                  maxWidth: 680,
                  mx: 'auto',
                  lineHeight: 1.4,
                }}
              >
                Ongoing hospital infrastructure, renovation, and modernization works at Govt RSRM Lying-in Hospital.
              </Typography>
            </Box>

            {/* Construction Projects Cards Container - Guaranteed 2 Side-by-Side 50%-50% Equal Boxes */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                gap: { xs: 2.5, md: 3 },
                alignItems: 'stretch',
                width: '100%',
              }}
            >
              {constructionProjects.map((proj) => (
                <Paper
                  key={proj.id}
                  elevation={0}
                  sx={{
                    flex: { xs: '1 1 100%', md: '0 0 calc(50% - 12px)' },
                    width: { xs: '100%', md: 'calc(50% - 12px)' },
                    p: { xs: 2.5, sm: 3 },
                    borderRadius: '16px',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(192, 41, 143, 0.2)',
                    boxShadow: '0 8px 24px rgba(192, 41, 143, 0.06)',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 14px 35px rgba(192, 41, 143, 0.12)',
                      borderColor: '#ED018F',
                    },
                  }}
                >
                  {/* Top Decorative Banner Strip */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '5px',
                      backgroundColor: proj.tagColor,
                    }}
                  />

                  <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Category Badge & Status Chip */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.8, flexWrap: 'wrap', gap: 1 }}>
                      <Chip
                        label={proj.category}
                        size="small"
                        sx={{
                          backgroundColor: '#FDF0F7',
                          color: '#ED018F',
                          fontWeight: 800,
                          fontSize: '0.675rem',
                          letterSpacing: '0.04em',
                          borderRadius: '6px',
                        }}
                      />
                      <Chip
                        icon={<EngineeringIcon sx={{ fontSize: '15px !important', color: '#FFFFFF !important' }} />}
                        label={proj.status}
                        size="small"
                        sx={{
                          backgroundColor: proj.tagColor,
                          color: '#FFFFFF',
                          fontWeight: 700,
                          fontSize: '0.675rem',
                          borderRadius: '6px',
                        }}
                      />
                    </Box>

                    {/* Main Project Title matching user image bullet points */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: '"Times New Roman", Times, serif',
                        fontWeight: 800,
                        fontSize: { xs: '1.05rem', sm: '1.15rem' },
                        color: '#1F2A44',
                        lineHeight: 1.35,
                        mb: 1.5,
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1,
                      }}
                    >
                      <Box component="span" sx={{ color: '#ED018F', fontSize: '1.3rem', lineHeight: 1 }}>
                        •
                      </Box>
                      {proj.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: '#5C5A66',
                        fontSize: '0.825rem',
                        lineHeight: 1.5,
                        mb: 2,
                      }}
                    >
                      {proj.description}
                    </Typography>

                    {/* Key Highlights List */}
                    <Stack spacing={0.8} sx={{ mb: 2.5, mt: 'auto' }}>
                      {proj.highlights.map((item, idx) => (
                        <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                          <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: '#ED018F' }} />
                          <Typography variant="body2" sx={{ color: '#1F2A44', fontWeight: 600, fontSize: '0.8rem' }}>
                            {item}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>

                  {/* View Details Action Button */}
                  <Button
                    variant="outlined"
                    onClick={() => setSelectedProject(proj)}
                    startIcon={<VisibilityIcon sx={{ fontSize: '0.9rem !important' }} />}
                    sx={{
                      borderColor: '#ED018F',
                      color: '#ED018F',
                      fontWeight: 700,
                      borderRadius: '8px',
                      py: 0.8,
                      fontSize: '0.775rem',
                      mt: 1,
                      '&:hover': {
                        backgroundColor: '#ED018F',
                        color: '#FFFFFF',
                        borderColor: '#ED018F',
                      },
                    }}
                  >
                    VIEW PROJECT SPECIFICATIONS
                  </Button>
                </Paper>
              ))}
            </Box>
          </Box>

          <Divider sx={{ my: { xs: 4, md: 6 }, borderColor: 'rgba(61, 24, 86, 0.1)' }} />

          {/* ==================================================================== */}
          {/* SECTION 2: HOSPITAL ANNOUNCEMENTS & EVENTS */}
          {/* ==================================================================== */}
          <Box>
            <Box sx={{ textAlign: 'center', mb: { xs: 2.5, md: 3.5 } }}>
              <Typography
                variant="overline"
                sx={{
                  color: '#ED018F',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  fontSize: { xs: '0.72rem', sm: '0.8rem' },
                  display: 'block',
                  mb: 0.3,
                }}
              >
                HOSPITAL ANNOUNCEMENTS
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: '"Times New Roman", Times, serif',
                  fontWeight: 800,
                  color: '#1F2A44',
                  fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' },
                  lineHeight: 1.15,
                  mb: 0.5,
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                }}
              >
                RECENT NEWS & ACADEMIC EVENTS
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
                gap: { xs: 2.5, md: 3 },
                width: '100%',
              }}
            >
              {generalNewsItems.map((news) => (
                <Paper
                  key={news.id}
                  elevation={0}
                  sx={{
                    p: { xs: 2.5, sm: 3 },
                    height: '100%',
                    borderRadius: '16px',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(192, 41, 143, 0.15)',
                    boxShadow: '0 6px 20px rgba(31, 26, 77, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: '#ED018F',
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 28px rgba(192, 41, 143, 0.12)',
                    },
                  }}
                >
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                      <Chip
                        label={news.category}
                        size="small"
                        sx={{
                          backgroundColor: '#FDF0F7',
                          color: '#ED018F',
                          fontWeight: 800,
                          fontSize: '0.675rem',
                          borderRadius: '6px',
                        }}
                      />
                      <Typography variant="caption" sx={{ color: '#888', fontWeight: 600 }}>
                        {news.date}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: '0.95rem', md: '1.05rem' },
                        color: '#1F2A44',
                        lineHeight: 1.35,
                        mb: 1.5,
                        fontFamily: '"Times New Roman", Times, serif',
                      }}
                    >
                      {news.title}
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#5C5A66', fontSize: '0.85rem', lineHeight: 1.55 }}>
                      {news.summary}
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Interactive Project Specification Detail Dialog */}
      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '20px',
              p: 1,
            },
          },
        }}
      >
        {selectedProject && (
          <>
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
                pb: 1.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#1F2A44', fontSize: '1rem', fontFamily: '"Times New Roman", Times, serif' }}>
                    {selectedProject.category}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#ED018F', fontWeight: 700 }}>
                    Status: {selectedProject.status}
                  </Typography>
                </Box>
              </Box>

              <IconButton onClick={() => setSelectedProject(null)}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent sx={{ py: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#ED018F', fontWeight: 800, mb: 1 }}>
                PROJECT TITLE:
              </Typography>
              <Typography variant="body1" sx={{ color: '#1F2A44', fontWeight: 800, fontSize: '1.1rem', mb: 2, lineHeight: 1.4 }}>
                {selectedProject.title}
              </Typography>

              <Typography variant="subtitle2" sx={{ color: '#ED018F', fontWeight: 800, mb: 1 }}>
                PROJECT OVERVIEW:
              </Typography>
              <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6, fontSize: '0.9rem', mb: 3 }}>
                {selectedProject.description}
              </Typography>

              <Typography variant="subtitle2" sx={{ color: '#ED018F', fontWeight: 800, mb: 1 }}>
                KEY UPGRADE HIGHLIGHTS:
              </Typography>
              <Stack spacing={1}>
                {selectedProject.highlights.map((h, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, backgroundColor: '#FDF0F7', p: 1.2, borderRadius: '8px' }}>
                    <CheckCircleOutlinedIcon sx={{ fontSize: 18, color: '#ED018F' }} />
                    <Typography variant="body2" sx={{ color: '#1F2A44', fontWeight: 600, fontSize: '0.85rem' }}>
                      {h}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2.5 }}>
              <Button
                variant="contained"
                onClick={() => setSelectedProject(null)}
                sx={{ backgroundColor: '#ED018F', color: '#FFFFFF', fontWeight: 700, borderRadius: '10px', '&:hover': { backgroundColor: '#A02076' } }}
              >
                Close Details
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Bottom Footer Component */}
      <Footer />
    </Box>
  );
};

export default NewsEventsPage;
