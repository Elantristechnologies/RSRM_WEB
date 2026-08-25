// =================================================================================
// LOGO & YOUTUBE VIDEO COMBINED SECTION (src/components/LogoVideoSection.jsx):
// Exact Visible Viewport Height Section: calc(100vh - 80px) accounting for top Navbar.
// Content is perfectly centered vertically so top & bottom spacing are 100% equal.
// Next section does not peek in at the bottom.
// =================================================================================
import React from 'react';
import { Box, Typography } from '@mui/material';

// LOGO IMAGE PATH:
const LOGO_IMG = '/RSRM Hospital Logo.png';

const LogoVideoSection = ({ videoId = 'tZeR1AGk_Uk' }) => {
  return (
    <Box
      id="logo-video-section"
      sx={{
        width: '100%',
        minHeight: { xs: 'auto', md: 'calc(100vh - 80px)' },
        height: { md: 'calc(100vh - 80px)' }, // Accounts for fixed Navbar height (~80px)
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(61, 24, 86, 0.08)',
        borderBottom: '1px solid rgba(61, 24, 86, 0.08)',
        boxSizing: 'border-box',
      }}
    >
      {/* -------------------------------------------------------------------------
          LEFT HALF: HOSPITAL LOGO & CREST (50% WIDTH, CENTERED VERTICALLY)
          ------------------------------------------------------------------------- */}
      <Box
        sx={{
          flex: { xs: '1 1 100%', md: '1 1 50%' },
          width: { xs: '100%', md: '50%' },
          height: '100%',
          minHeight: { xs: 'auto', md: 'calc(100vh - 80px)' },
          py: { xs: 4, sm: 5, md: 3 },
          px: { xs: 3, sm: 5, md: 6, lg: 8 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center', // Content centered vertically for equal top & bottom space
          alignItems: 'center',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #F9F5FC 60%, #F4ECFA 100%)',
          position: 'relative',
          boxSizing: 'border-box',
        }}
      >
        {/* Background Ring Accent */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: 280, sm: 440, md: 500, lg: 560 },
            height: { xs: 280, sm: 440, md: 500, lg: 560 },
            borderRadius: '50%',
            border: '1px dashed rgba(192, 41, 143, 0.12)',
            pointerEvents: 'none',
          }}
        />

        <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 480, width: '100%' }}>
          {/* OVERLINE TAG */}
          <Typography
            variant="overline"
            sx={{
              color: '#ED018F',
              fontWeight: 800,
              letterSpacing: '0.18em',
              fontSize: { xs: '0.75rem', sm: '0.825rem' },
              display: 'block',
              mb: 1,
            }}
          >
            OFFICIAL HOSPITAL CREST
          </Typography>

          {/* LOGO BADGE */}
          <Box
            sx={{
              width: { xs: 140, sm: 180, md: 200, lg: 225 },
              height: { xs: 140, sm: 180, md: 200, lg: 225 },
              mx: 'auto',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 15px 40px rgba(61, 24, 86, 0.12), 0 0 30px rgba(192, 41, 143, 0.08)',
              border: '3px solid rgba(192, 41, 143, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: { xs: 2, sm: 2.5, md: 2.8 },
              mb: 2,
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 20px 50px rgba(61, 24, 86, 0.18)',
                borderColor: '#C0298F',
              },
            }}
          >
            <Box
              component="img"
              src={LOGO_IMG}
              alt="Govt RSRM Lying In Hospital Logo"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </Box>

          {/* HOSPITAL TITLE */}
          <Typography
            variant="h2"
            sx={{
              color: '#3D1856',
              fontWeight: 700,
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.55rem', lg: '1.75rem' },
              letterSpacing: '0.03em',
              mb: 0.8,
              textTransform: 'uppercase',
            }}
          >
            Govt RSRM Lying-In Hospital
          </Typography>

          {/* ESTABLISHED SUB-LABEL */}
          <Typography
            variant="overline"
            sx={{
              color: '#C0298F',
              fontWeight: 700,
              letterSpacing: '0.15em',
              fontSize: { xs: '0.7rem', sm: '0.775rem' },
              display: 'block',
            }}
          >
            ROYAPURAM, CHENNAI • ESTABLISHED 1880
          </Typography>
        </Box>
      </Box>

      {/* -------------------------------------------------------------------------
          RIGHT HALF: YOUTUBE OVERVIEW VIDEO (50% WIDTH, CENTERED VERTICALLY)
          ------------------------------------------------------------------------- */}
      <Box
        sx={{
          flex: { xs: '1 1 100%', md: '1 1 50%' },
          width: { xs: '100%', md: '50%' },
          height: '100%',
          minHeight: { xs: 'auto', md: 'calc(100vh - 80px)' },
          py: { xs: 4, sm: 5, md: 3 },
          px: { xs: 3, sm: 5, md: 6, lg: 8 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center', // Content centered vertically for equal top & bottom space
          alignItems: 'center',
          textAlign: 'center',
          backgroundColor: '#FAF7FD',
          borderLeft: { md: '1px solid rgba(61, 24, 86, 0.1)' },
          borderTop: { xs: '1px solid rgba(61, 24, 86, 0.08)', md: 'none' },
          position: 'relative',
          boxSizing: 'border-box',
        }}
      >
        {/* Background Ring Accent */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: 280, sm: 440, md: 500, lg: 560 },
            height: { xs: 280, sm: 440, md: 500, lg: 560 },
            borderRadius: '50%',
            border: '1px dashed rgba(61, 24, 86, 0.08)',
            pointerEvents: 'none',
          }}
        />

        <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 480, width: '100%' }}>
          {/* OVERLINE TAG */}
          <Typography
            variant="overline"
            sx={{
              color: '#ED018F',
              fontWeight: 800,
              letterSpacing: '0.18em',
              fontSize: { xs: '0.75rem', sm: '0.825rem' },
              display: 'block',
              mb: 1,
            }}
          >
            DEPARTMENT OVERVIEW VIDEO
          </Typography>

          {/* VIDEO HEADING */}
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Times New Roman", Times, serif',
              fontWeight: 800,
              fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.55rem', lg: '1.75rem' },
              color: '#1F2A44',
              mb: 2,
            }}
          >
            Govt RSRM Lying-in Hospital Overview
          </Typography>

          {/* YOUTUBE IFRAME PLAYER */}
          <Box
            sx={{
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: { xs: '16px', md: '20px' },
              overflow: 'hidden',
              boxShadow: '0 15px 35px rgba(61, 24, 86, 0.16)',
              border: '2px solid rgba(237, 1, 143, 0.25)',
              backgroundColor: '#000000',
              position: 'relative',
              transition: 'all 0.4s ease',
              '&:hover': {
                boxShadow: '0 20px 45px rgba(61, 24, 86, 0.22)',
                borderColor: 'rgba(237, 1, 143, 0.4)',
              },
            }}
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
              title="Govt RSRM Lying-In Hospital Department Overview Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                border: 'none',
                width: '100%',
                height: '100%',
                display: 'block',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LogoVideoSection;
