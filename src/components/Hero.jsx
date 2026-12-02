// =================================================================================
// HERO SECTION COMPONENT (src/components/Hero.jsx):
// Renders the main top hero banner with hospital title, tagline, CTA buttons,
// right-hand heritage building photo with white fade overlay, and bottom stats counter bar.
// =================================================================================
import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  IconButton,
  Stack,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import StatsBar from './StatsBar';

// HERO RIGHT-HAND BUILDING PHOTO ASSET:
import hospitalHeroImg from '../assets/HOPITAL_IMAGE.jpeg';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
        pt: { xs: '72px', md: '78px', lg: '84px' },
        pb: { xs: 1, md: 2 },
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* -------------------------------------------------------------------------
          HERO BACKGROUND IMAGE (FULL COVER):
          Hospital building photo path: src/assets/HOPITAL_IMAGE.jpeg
          ------------------------------------------------------------------------- */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src={hospitalHeroImg}
          alt="Govt RSRM Lying-in Hospital Building"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top', // Anchors to top building content, cropping bottom ground
            display: 'block',
          }}
        />
      </Box>

      {/* -------------------------------------------------------------------------
          MAIN HERO TEXT & CONTENT CONTAINER:
          Positioned below the building name board for optimal visual hierarchy
          ------------------------------------------------------------------------- */}
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          px: { xs: 2.5, sm: 4, md: 6, lg: 7 },
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center', // Centers all children horizontally
          justifyContent: 'flex-end', // Moves content well towards the bottom
          pt: { xs: 2, md: 4 },
          pb: { xs: 3, md: 5 },
          width: '100%',
        }}
      >
        {/* DESKTOP VERTICAL SOCIAL MEDIA ICONS BAR (Left Floating) */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            gap: 1.5,
            position: 'absolute',
            left: { md: 24, lg: 36 },
            top: '55%',
            transform: 'translateY(-50%)',
            zIndex: 3,
          }}
        >
          {[
            { icon: <FacebookIcon fontSize="small" />, key: 'fb', link: 'https://facebook.com' },
            { icon: <InstagramIcon fontSize="small" />, key: 'ig', link: 'https://instagram.com' },
            { icon: <YouTubeIcon fontSize="small" />, key: 'yt', link: 'https://youtube.com' },
            { icon: <LinkedInIcon fontSize="small" />, key: 'in', link: 'https://linkedin.com' },
          ].map((item) => (
            <IconButton
              key={item.key}
              component="a"
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid rgba(61, 24, 86, 0.18)',
                color: '#3D1856',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 2px 8px rgba(61, 24, 86, 0.08)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: '#C0298F',
                  color: '#FFFFFF',
                  borderColor: '#C0298F',
                  transform: 'scale(1.1)',
                },
              }}
            >
              {item.icon}
            </IconButton>
          ))}
        </Box>

        {/* 100% HORIZONTALLY CENTERED CONTENT CONTAINER */}
        <Box
          sx={{
            width: '100%',
            maxWidth: { xs: '100%', sm: 760, md: 880, lg: 960 },
            mx: 'auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {/* Mobile Social Media Icons */}
          <Stack
            direction="row"
            spacing={1.5}
            justifyContent="center"
            sx={{ display: { xs: 'flex', md: 'none' }, mb: 1.5 }}
          >
            {[
              { icon: <FacebookIcon fontSize="small" />, key: 'fb' },
              { icon: <InstagramIcon fontSize="small" />, key: 'ig' },
              { icon: <YouTubeIcon fontSize="small" />, key: 'yt' },
              { icon: <LinkedInIcon fontSize="small" />, key: 'in' },
            ].map((item) => (
              <IconButton
                key={item.key}
                size="small"
                sx={{
                  width: 32,
                  height: 32,
                  border: '1px solid rgba(61, 24, 86, 0.2)',
                  color: '#3D1856',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(4px)',
                }}
              >
                {item.icon}
              </IconButton>
            ))}
          </Stack>

          {/* HERO SECONDARY DESCRIPTION (With White Box) */}
          <Box
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(61, 24, 86, 0.14)',
              borderRadius: '20px',
              py: { xs: 1.2, sm: 1.4, md: 1.6 },
              px: { xs: 2.5, sm: 3.5, md: 4.5 },
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              maxWidth: 720,
              mx: 'auto',
              mb: 2.5,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1.02rem' },
                color: '#1F2A44',
                lineHeight: 1.6,
                fontWeight: 600,
                textAlign: 'center',
                m: 0,
              }}
            >
              Dedicated to Women's Health, Education, Research and Compassionate Care for every stage of life.
            </Typography>
          </Box>

          {/* HERO ACTION BUTTONS: "Explore Department" & "Academic Programmes" */}
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              mx: 'auto',
              mt: 1,
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2.5}
              justifyContent="center"
              alignItems="center"
              sx={{ width: 'auto', mx: 'auto' }}
            >
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                onClick={() => {
                  const el = document.querySelector('#about');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                sx={{
                  backgroundColor: '#3D1856',
                  color: '#FFFFFF',
                  py: 1.3,
                  px: 3.5,
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  borderRadius: '30px',
                  boxShadow: '0 6px 20px rgba(61, 24, 86, 0.35)',
                  textTransform: 'none',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: '#2A0F3D',
                  },
                }}
              >
                EXPLORE DEPARTMENT
              </Button>

              <Button
                variant="outlined"
                endIcon={<ArrowForwardIcon />}
                onClick={() => {
                  const el = document.querySelector('#academics');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                sx={{
                  borderColor: 'rgba(61, 24, 86, 0.4)',
                  color: '#3D1856',
                  py: 1.3,
                  px: 3.5,
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  borderRadius: '30px',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(4px)',
                  textTransform: 'none',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    borderColor: '#3D1856',
                    backgroundColor: '#FFFFFF',
                  },
                }}
              >
                ACADEMIC PROGRAMMES
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* -------------------------------------------------------------------------
          HERO FOOTER BAR: Scroll Down Button + Key Hospital Metrics (StatsBar)
          ------------------------------------------------------------------------- */}
      <Box sx={{ position: 'relative', zIndex: 10, width: '100%', mt: 'auto' }}>
        {/* Scroll Down Arrow Indicator */}
        <Box
          sx={{
            textAlign: 'center',
            mb: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <IconButton
            onClick={scrollToAbout}
            size="small"
            sx={{
              backgroundColor: '#FFFFFF',
              color: '#3D1856',
              boxShadow: '0 4px 14px rgba(61, 24, 86, 0.2)',
              border: '1px solid rgba(61, 24, 86, 0.12)',
              py: 0.5,
              px: 0.5,
              '&:hover': {
                backgroundColor: '#3D1856',
                color: '#FFFFFF',
              },
            }}
          >
            <KeyboardArrowDownIcon fontSize="small" />
          </IconButton>
          <Typography
            variant="caption"
            sx={{
              color: '#3D1856',
              fontWeight: 800,
              fontSize: '0.625rem',
              letterSpacing: '0.12em',
              mt: 0.3,
              textTransform: 'uppercase',
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              px: 1,
              borderRadius: 1,
            }}
          >
            SCROLL DOWN
          </Typography>
        </Box>

        {/* Key Hospital Statistics Metrics Bar */}
        <StatsBar />
      </Box>
    </Box>
  );
};

export default Hero;
