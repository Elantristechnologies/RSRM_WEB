// =================================================================================
// ACADEMICS & RESEARCH DUAL BANNER (src/components/AcademicsResearchBanner.jsx):
// Renders the 50/50 split gradient banner section:
// - Left 50%: Academic Programmes (MD, MS, DGO, DCH, PG Seats)
// - Right 50%: Research & Publications (Clinicial Trials, Publications, Ethics Committee)
// =================================================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const GRADUATION_BOOKS_IMG = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80';
const RESEARCHER_MICROSCOPE_IMG = 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80';

const AcademicsResearchBanner = () => {
  const navigate = useNavigate();
  return (
    <Box
      id="academics"
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        background: 'linear-gradient(90deg, #3D1856 0%, #7B1E72 50%, #C0298F 100%)',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* -------------------------------------------------------------------------
          LEFT HALF: ACADEMIC PROGRAMMES (50% Width)
          ------------------------------------------------------------------------- */}
      <Box
        sx={{
          flex: { xs: '1 1 100%', md: '1 1 50%' },
          width: { xs: '100%', md: '50%' },
          position: 'relative',
          py: { xs: 6, md: 10 },
          px: { xs: 3, sm: 4, md: 5, lg: 6 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          minHeight: { xs: 320, md: 400 },
          boxSizing: 'border-box',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url(${GRADUATION_BOOKS_IMG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.22,
            mixBlendMode: 'luminosity',
            pointerEvents: 'none',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 520 }}>
          <Typography
            variant="overline"
            sx={{
              color: '#E0D0F0',
              fontWeight: 700,
              letterSpacing: '0.15em',
              fontSize: '0.8rem',
              display: 'block',
              mb: 1,
            }}
          >
            ACADEMICS
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.8rem', sm: '2.4rem', md: '2.8rem' },
              color: '#FFFFFF',
              mb: 2,
              lineHeight: 1.15,
            }}
          >
            Shaping Future Leaders
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: { xs: '0.9rem', md: '0.975rem' },
              lineHeight: 1.6,
              mb: 3.5,
            }}
          >
            PG Programmes, PG Seats, Dissertation Repository, E-Journals, Symposiums, Workshops and more.
          </Typography>

          <Button
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            onClick={() => {
              const el = document.querySelector('#news');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            sx={{
              borderColor: '#FFFFFF',
              color: '#FFFFFF',
              py: 1.2,
              px: 3.5,
              fontSize: '0.775rem',
              fontWeight: 700,
              borderRadius: '30px',
              '&:hover': {
                backgroundColor: '#FFFFFF',
                color: '#3D1856',
                borderColor: '#FFFFFF',
              },
            }}
          >
            EXPLORE ACADEMICS
          </Button>
        </Box>
      </Box>

      {/* Right Half - RESEARCH & PUBLICATIONS (Exactly 50% Width) */}
      <Box
        id="research"
        sx={{
          flex: { xs: '1 1 100%', md: '1 1 50%' },
          width: { xs: '100%', md: '50%' },
          position: 'relative',
          py: { xs: 6, md: 10 },
          px: { xs: 3, sm: 4, md: 5, lg: 6 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          minHeight: { xs: 320, md: 400 },
          borderLeft: { md: '1px solid rgba(255, 255, 255, 0.15)' },
          boxSizing: 'border-box',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url(${RESEARCHER_MICROSCOPE_IMG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.25,
            mixBlendMode: 'luminosity',
            pointerEvents: 'none',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 520 }}>
          <Typography
            variant="overline"
            sx={{
              color: '#FDE8F3',
              fontWeight: 700,
              letterSpacing: '0.15em',
              fontSize: '0.8rem',
              display: 'block',
              mb: 1,
            }}
          >
            RESEARCH & PUBLICATIONS
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.8rem', sm: '2.4rem', md: '2.8rem' },
              color: '#FFFFFF',
              mb: 2,
              lineHeight: 1.15,
            }}
          >
            Innovate. Research. Impact.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: { xs: '0.9rem', md: '0.975rem' },
              lineHeight: 1.6,
              mb: 3.5,
            }}
          >
            Discover our research projects, publications, achievements and contributions to maternal and fetal medicine.
          </Typography>

          <Button
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            onClick={() => {
              navigate('/research');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            sx={{
              borderColor: '#FFFFFF',
              color: '#FFFFFF',
              py: 1.2,
              px: 3.5,
              fontSize: '0.775rem',
              fontWeight: 700,
              borderRadius: '30px',
              '&:hover': {
                backgroundColor: '#FFFFFF',
                color: '#C0298F',
                borderColor: '#FFFFFF',
              },
            }}
          >
            VIEW RESEARCH
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AcademicsResearchBanner;
