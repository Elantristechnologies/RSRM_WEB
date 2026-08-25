// =================================================================================
// DEPARTMENT OVERVIEW YOUTUBE VIDEO SECTION (src/components/DepartmentVideo.jsx):
// YouTube video overview section render panna indha code use aagudhu.
// YouTube video mathanumna `videoId = 'tZeR1AGk_Uk'` la pudhu video ID podalaam!
// =================================================================================
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

// TO CHANGE YOUTUBE VIDEO: Replace 'tZeR1AGk_Uk' with any YouTube video ID!
const DepartmentVideo = ({ videoId = 'tZeR1AGk_Uk' }) => {
  return (
    <Box
      id="overview-video"
      sx={{
        py: { xs: 5, md: 8 }, // Top & bottom vertical padding
        px: { xs: 1.5, sm: 2.5, md: 4, lg: 5 }, // Horizontal padding reduced for max width
        backgroundColor: '#FAF8FC', // Soft lavender background color
        borderBottom: '1px solid rgba(61, 24, 86, 0.06)', // Bottom divider line
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Ring Accent */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { xs: 350, sm: 600, md: 900, lg: 1200 },
          height: { xs: 350, sm: 600, md: 900, lg: 1200 },
          borderRadius: '50%',
          border: '1px dashed rgba(61, 24, 86, 0.08)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth={false} disableGutters sx={{ width: '100%', position: 'relative', zIndex: 2 }}>
        <Box
          sx={{
            display: 'flex', // Flexbox container
            flexDirection: 'column', // Top to bottom alignment
            alignItems: 'center', // Center items horizontally
            textAlign: 'center', // Center align text
            width: '100%',
          }}
        >
          {/* SECTION OVERLINE TAG - Small Pink Subtitle */}
          <Typography
            variant="overline"
            sx={{
              color: '#ED018F', // Bright Pink Text Color
              fontWeight: 800, // Extra Bold weight
              letterSpacing: '0.18em', // Wide letter spacing
              fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' }, // Font size across devices
              display: 'block', // Display block
              mb: 1, // Bottom margin gap
            }}
          >
            DEPARTMENT OVERVIEW VIDEO
          </Typography>

          {/* SECTION MAIN HEADING - Big Title Text */}
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Times New Roman", Times, serif', // Serif font style
              fontWeight: 800, // Bold weight
              fontSize: { xs: '1.6rem', sm: '2.2rem', md: '2.8rem' }, // Responsive font size
              color: '#1F2A44', // Dark Navy Blue Color
              mb: 4, // Bottom margin to video box
              maxWidth: 900, // Max text width
            }}
          >
            Govt RSRM Lying-in Hospital Overview
          </Typography>

          {/* RESPONSIVE 16:9 YOUTUBE PLAYER IFRAME BOX */}
          <Box
            sx={{
              width: '100%', // Full width inside max bounds
              maxWidth: '100%', // 100% full width screen coverage
              aspectRatio: '16 / 9', // Standard 16:9 Video Ratio
              borderRadius: { xs: '16px', md: '28px' }, // Curved corners for video box
              overflow: 'hidden', // Video corners sharp borders cut
              boxShadow: '0 30px 70px rgba(61, 24, 86, 0.22)', // Deep purple video box shadow
              border: '2px solid rgba(237, 1, 143, 0.3)', // Soft pink outline border
              backgroundColor: '#000000', // Black background before video loads
              position: 'relative', // Relative position
              transition: 'all 0.4s ease',
              '&:hover': {
                boxShadow: '0 35px 80px rgba(61, 24, 86, 0.3)',
                borderColor: '#ED018F',
              },
            }}
          >
            <iframe
              width="100%" // Iframe full 100% width
              height="100%" // Iframe full 100% height
              src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`} // YouTube video embed link
              title="Govt RSRM Lying-In Hospital Department Overview Video" // Accessibility title
              frameBorder="0" // Border remove panna
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen // Fullscreen button enable panna
              style={{
                border: 'none',
                width: '100%',
                height: '100%',
                display: 'block',
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default DepartmentVideo;
