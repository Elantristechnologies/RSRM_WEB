// =================================================================================
// HERO SECTION COMPONENT (src/components/Hero.jsx):
// Renders the main top hero banner with hospital title, tagline, CTA buttons,
// right-hand heritage building photo, and bottom stats counter bar.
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
      id="home" // Section ID navigation jump panna
      sx={{
        position: 'relative', // Relative position inside elements align panna
        backgroundColor: '#FFFFFF', // Clean White background color
        overflow: 'hidden', // Extra overflow elements hide panna
        pt: { xs: '72px', md: '78px', lg: '84px' }, // Top padding navbar height ku thagundhapadi adjust panna
        pb: { xs: 1, md: 2 }, // Bottom padding space
        minHeight: '100vh', // Minimum 100% viewport height
        display: 'flex', // Flexbox layout activate panna
        flexDirection: 'column', // Top to bottom column direction
        justifyContent: 'space-between', // Top content and bottom stats bar spilt align panna
      }}
    >
      {/* -------------------------------------------------------------------------
          HERO BACKGROUND IMAGE & WHITE GRADIENT SHADE OVERLAY:
          Hospital building photo path: src/assets/HOPITAL_IMAGE.jpeg
          ------------------------------------------------------------------------- */}
      <Box
        sx={{
          position: 'absolute', // Background position fix panna
          top: 0, // Top align 0
          right: 0, // Right align 0
          bottom: 0, // Bottom align 0
          left: { xs: 0, md: 'auto' }, // Mobile screen la left 0, Desktop la right side poga auto
          width: { xs: '100%', md: '64%', lg: '68%' }, // Building photo width (Right side ~65% width)
          height: '100%', // Full height cover panna
          zIndex: 1, // Background layer depth 1
          overflow: 'hidden', // Picture bounds out of box cutout panna
        }}
      >
        <Box
          component="img" // HTML img tag rendering
          src={hospitalHeroImg} // Image URL import file path
          alt="Govt RSRM Lying-in Hospital Building" // Alternative text name
          sx={{
            width: '100%', // Image 100% width fill
            height: '100%', // Image 100% height fill
            objectFit: 'cover', // Image ratio blur aagama cover fit aagum
            objectPosition: { xs: 'center top', md: 'center top' }, // Building top view Focus center panna
            display: 'block', // Display block
          }}
        />

        {/* Solid White Fade Shade Overlay (Protects text readability over photo) */}
        <Box
          sx={{
            position: 'absolute', // Overlay exact top-left fix panna
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: { // Gradient shade: Left side white ah irukkum, Right side photo theriyum
              xs: 'linear-gradient(to bottom, #FFFFFF 0%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0) 80%)',
              md: 'linear-gradient(to right, #FFFFFF 0%, #FFFFFF 8%, rgba(255,255,255,0.85) 20%, rgba(255,255,255,0) 68%)', 
            },
            pointerEvents: 'none', // Mouse interaction block panna
          }}
        />

        {/* Soft Bottom Edge Fade Gradient */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '18%', // Bottom 18% fade height
            display: { xs: 'none', md: 'block' }, // Desktop la mattum bottom fade show panna
            background:
              'linear-gradient(to top, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)', // Bottom to top white fade
            pointerEvents: 'none',
          }}
        />
      </Box>

      {/* -------------------------------------------------------------------------
          MAIN HERO TEXT & CONTENT CONTAINER:
          ------------------------------------------------------------------------- */}
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, // Horizontal padding margin
          position: 'relative', // Relative layer position
          zIndex: 2, // Z-Index 2 (Image overlay mela text sariya theriya)
          flex: 1, // Flex grow space
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center', // Vertically center text content
          py: { xs: 2, md: 3 }, // Vertical padding
          width: '100%',
        }}
      >
        <Grid container alignItems="center">
          <Grid item xs={12} md={7} lg={6.5}>
            <Stack direction="row" spacing={{ md: 2.5, lg: 3 }} alignItems="flex-start">
              
              {/* DESKTOP VERTICAL SOCIAL MEDIA ICONS BAR: */}
              <Box
                sx={{
                  display: { xs: 'none', md: 'flex' }, // Desktop screen la flex bar
                  flexDirection: 'column', // Vertical icons stack
                  gap: 1.5, // Space between social icons
                  pt: 0.5,
                  flexShrink: 0,
                }}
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
                      width: 36, // Icon button width 36px
                      height: 36, // Icon button height 36px
                      borderRadius: '50%', // Circle shape icon button
                      border: '1px solid rgba(61, 24, 86, 0.18)', // Soft purple border
                      color: '#3D1856', // Icon color Dark Purple
                      backgroundColor: '#FFFFFF', // White background
                      boxShadow: '0 2px 8px rgba(61, 24, 86, 0.08)', // Faint shadow
                      transition: 'all 0.3s ease', // Smooth hover transition
                      '&:hover': { // Hover effect
                        backgroundColor: '#3D1856', // Background purple ah maarum
                        color: '#FFFFFF', // Icon color white ah maarum
                        borderColor: '#3D1856',
                        transform: 'scale(1.1)', // 10% zoom in on hover
                      },
                    }}
                  >
                    {item.icon}
                  </IconButton>
                ))}
              </Box>

              {/* MAIN TEXT HEADINGS & BUTTONS BLOCK */}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                {/* Mobile Social Media Icons */}
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ display: { xs: 'flex', md: 'none' }, mb: 1.5 }} // Mobile screen horizontal row bar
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
                        width: 32, // Mobile icon button width 32px
                        height: 32, // Mobile icon button height 32px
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

                {/* HERO SUB-LABEL: Overline Welcome text */}
                <Typography
                  variant="overline"
                  sx={{
                    color: '#C0298F', // Bright Pink Subtitle Color
                    fontWeight: 700, // Bold weight
                    letterSpacing: '0.15em', // Wide letter spacing
                    fontSize: '0.8rem', // Text size 0.8rem
                    display: 'block',
                    mb: 0.8, // Bottom gap
                  }}
                >
                  WELCOME TO —
                </Typography>

                {/* HERO MAIN TITLE: Primary Hospital Name Heading */}
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '1.85rem', sm: '2.3rem', md: '2.6rem', lg: '3.1rem' }, // Title font size for mobile to large screens
                    lineHeight: 1.15, // Line height spacing
                    color: '#C0298F', // Deep Pink Primary Title Color
                    fontWeight: 700, // Bold text
                    mb: 1.5, // Bottom margin to tagline
                    textShadow: { xs: '0 1px 4px rgba(255,255,255,0.8)', md: 'none' }, // Mobile text drop shadow for clarity
                  }}
                >
                  Govt RSRM Lying In Hospital
                  <Box
                    component="span"
                    sx={{
                      display: 'block',
                      fontSize: { xs: '1.35rem', sm: '1.75rem', md: '2.0rem' }, // Sub-heading location text size
                      color: '#C0298F',
                      fontWeight: 700,
                      mt: 0.5,
                    }}
                  >
                    Royapuram, Chennai
                  </Box>
                </Typography>

                {/* HERO TAGLINE: Italics slogan */}
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontSize: { xs: '0.875rem', md: '1rem' }, // Font size
                    fontWeight: 600, // Medium bold
                    color: '#1F2A44', // Navy Blue Color
                    mb: 1, // Bottom margin gap
                    fontStyle: 'italic', // Italicized slogan
                  }}
                >
                  Compassionate Care. Academic Excellence. Better Outcomes.
                </Typography>

                {/* HERO SECONDARY DESCRIPTION */}
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '0.825rem', md: '0.9rem' }, // Body text font size
                    color: '#44424D', // Dark Grey Color
                    lineHeight: 1.5, // Line spacing
                    mb: 2.5, // Bottom margin to buttons
                    maxWidth: 520, // Max paragraph width 520px
                    fontWeight: 500,
                  }}
                >
                  Dedicated to Women's Health, Education, Research and Compassionate Care for every stage of life.
                </Typography>

                {/* HERO ACTION BUTTONS: "Explore Department" & "Academic Programmes" */}
                <Stack
                  direction={{ xs: 'column', sm: 'row' }} // Mobile vertical buttons, Tablet/Desktop horizontal buttons
                  spacing={2} // Gap between buttons
                  sx={{ width: '100%' }}
                >
                  <Button
                    variant="contained" // Solid filled button
                    endIcon={<ArrowForwardIcon />} // Right arrow icon
                    onClick={() => {
                      const el = document.querySelector('#about'); // Scroll down to #about section
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    sx={{
                      backgroundColor: '#3D1856', // Solid Dark Purple Button Background
                      color: '#FFFFFF', // White text color
                      py: 1.3, // Vertical padding
                      px: 3.5, // Horizontal padding
                      fontSize: '0.825rem', // Button font size
                      fontWeight: 700, // Bold font weight
                      borderRadius: '30px', // Fully rounded capsule button shape
                      boxShadow: '0 6px 20px rgba(61, 24, 86, 0.35)', // Button elevation shadow
                      '&:hover': {
                        backgroundColor: '#2A0F3D', // Darker purple background on hover
                      },
                    }}
                  >
                    EXPLORE DEPARTMENT
                  </Button>

                  <Button
                    variant="outlined" // Bordered outline button
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => {
                      const el = document.querySelector('#academics'); // Scroll to #academics section
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    sx={{
                      borderColor: 'rgba(61, 24, 86, 0.4)', // Purple outline border color
                      color: '#3D1856', // Dark Purple button text
                      py: 1.3,
                      px: 3.5,
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      borderRadius: '30px', // Rounded capsule shape
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', // Semi-transparent white background
                      backdropFilter: 'blur(4px)',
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
            </Stack>
          </Grid>
        </Grid>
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
              backgroundColor: '#FFFFFF', // White circular background
              color: '#3D1856', // Purple arrow icon color
              boxShadow: '0 4px 14px rgba(61, 24, 86, 0.2)', // Soft shadow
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
