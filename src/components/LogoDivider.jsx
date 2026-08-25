// =================================================================================
// LOGO DIVIDER SECTION (src/components/LogoDivider.jsx):
// Center la Logo Badge and Established 1880 text show panna indha code use aagudhu
// =================================================================================
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

// LOGO IMAGE PATH: Logo picture d:\Company\... public folder la irundhu edukkum
const LOGO_IMG = '/RSRM Hospital Logo.png';

const LogoDivider = () => {
  return (
    <Box
      sx={{
        width: '100%', // Full screen width cover panna
        minHeight: '100vh', // Full screen height oda flex space
        py: { xs: 6, md: 10 }, // Top & bottom padding (mobile & desktop)
        background: 'radial-gradient(circle at center, #FFFFFF 0%, #F7F3FB 70%, #F0E8F7 100%)', // Soft purple background gradient shade
        borderTop: '1px solid rgba(61, 24, 86, 0.08)', // Top subtle line border
        borderBottom: '1px solid rgba(61, 24, 86, 0.08)', // Bottom subtle line border
        display: 'flex', // Flexbox layout activate panna
        alignItems: 'center', // Content vertically center align panna
        justifyContent: 'center', // Content horizontally center align panna
        position: 'relative', // Relative position inside elements handle panna
        overflow: 'hidden', // Extra content out of screen ponadhu hide panna
        boxSizing: 'border-box', // Padding and width total box size kulla maintain panna
      }}
    >
      {/* Background Decorative Rings - Design circular lines */}
      <Box
        sx={{
          position: 'absolute', // Background element ah fix panna
          top: '50%', // Vertical middle position
          left: '50%', // Horizontal middle position
          transform: 'translate(-50%, -50%)', // Exact center align calculate panna
          width: { xs: 320, sm: 480, md: 620 }, // Circle width (mobile to desktop size)
          height: { xs: 320, sm: 480, md: 620 }, // Circle height
          borderRadius: '50%', // Perfect round shape round panna
          border: '1px dashed rgba(192, 41, 143, 0.12)', // Dashed pink circular line
          pointerEvents: 'none', // Mouse click disturb aagama irukka
        }}
      />
      <Box
        sx={{
          position: 'absolute', // Outer ring background fix panna
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { xs: 420, sm: 620, md: 800 }, // Outer circle bigger width
          height: { xs: 420, sm: 620, md: 800 }, // Outer circle height
          borderRadius: '50%', // Round shape circle
          border: '1px solid rgba(61, 24, 86, 0.05)', // Outer solid faint ring line
          pointerEvents: 'none', // Mouse interaction block panna
        }}
      />

      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, position: 'relative', zIndex: 2, width: '100%' }}>
        <Box
          sx={{
            display: 'flex', // Vertical column layout
            flexDirection: 'column', // Text and logo stack top-to-bottom
            alignItems: 'center', // Center alignment for items
            justifyContent: 'center', // Center alignment inside box
            textAlign: 'center', // Text center align panna
            mx: 'auto', // Auto horizontal margin
          }}
        >
          {/* CENTERED LOGO BADGE - Round Box containing Hospital Logo */}
          <Box
            sx={{
              width: { xs: 130, sm: 160, md: 190, lg: 210 }, // Logo Badge width control panna (Mobile to Big screens)
              height: { xs: 130, sm: 160, md: 190, lg: 210 }, // Logo Badge height control panna
              borderRadius: '50%', // Rounded circle shape aakka (50% radius)
              backgroundColor: '#FFFFFF', // Clean White background color set panna
              boxShadow: '0 15px 40px rgba(61, 24, 86, 0.12), 0 0 30px rgba(192, 41, 143, 0.08)', // Soft purple shadow glow effect
              border: '2px solid rgba(192, 41, 143, 0.18)', // Pinkish border outline border
              display: 'flex', // Flexbox inner logo center panna
              alignItems: 'center', // Vertically center image
              justifyContent: 'center', // Horizontally center image
              p: { xs: 2, sm: 2.5, md: 3 }, // Inner padding space around logo
              mb: { xs: 3, md: 3.5 }, // Bottom margin distance to hospital text
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Smooth hover animation timing
              '&:hover': { // Mouse hover pannumbo effect
                transform: 'scale(1.05)', // Mouse hover panna 5% zoom in aagum
                boxShadow: '0 20px 50px rgba(61, 24, 86, 0.18)', // Shadow intensity increase aagum
                borderColor: '#C0298F', // Border color Dark Pink ah maarum
              },
            }}
          >
            {/* LOGO IMAGE COMPONENT */}
            <Box
              component="img" // HTML img tag convert panna
              src={LOGO_IMG} // Logo Image URL src file location
              alt="Govt RSRM Lying In Hospital Logo" // Image load aagalana alternative name show aagum
              sx={{
                width: '100%', // Image width box width ku 100% fill aagum
                height: '100%', // Image height box height ku 100% fill aagum
                objectFit: 'contain', // Image proportion stretch aagama clean ah fit aagum
                display: 'block', // Display block layout
              }}
            />
          </Box>

          {/* MAIN HOSPITAL TITLE - Big Heading Text */}
          <Typography
            variant="h2" // H2 heading element typography
            sx={{
              color: '#3D1856', // Dark Purple Text Color
              fontWeight: 700, // Bold font weight
              fontFamily: '"Times New Roman", Times, serif', // Serif classic font family
              fontSize: { xs: '1.1rem', sm: '1.35rem', md: '1.6rem', lg: '1.8rem' }, // Font size across screen sizes
              letterSpacing: '0.03em', // Spacing between letters
              mb: 0.8, // Bottom margin gap
              textTransform: 'uppercase', // Capital letters change panna
            }}
          >
            Govt RSRM Lying-In Hospital
          </Typography>

          {/* ESTABLISHMENT SUB-LABEL - Small Pink Subtitle Text */}
          <Typography
            variant="overline" // Overline uppercase font style
            sx={{
              color: '#C0298F', // Magenta Pink Text Color
              fontWeight: 700, // Bold text weight
              letterSpacing: '0.15em', // Wide letter spacing
              fontSize: { xs: '0.7rem', sm: '0.775rem', md: '0.825rem' }, // Subtitle text size
              display: 'block', // Display line block
            }}
          >
            ROYAPURAM, CHENNAI • ESTABLISHED 1880
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default LogoDivider;
