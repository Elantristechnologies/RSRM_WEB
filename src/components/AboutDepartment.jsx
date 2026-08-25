// =================================================================================
// ABOUT DEPARTMENT & FOUNDER HISTORY SECTION (src/components/AboutDepartment.jsx):
// Displays the founder Raja Sir Ramasamy Mudaliar portrait image and narrative
// history of the hospital's founding in 1880.
// =================================================================================
import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// FOUNDER PORTRAIT IMAGE ASSET: (src/assets/Picture1.png)
import founderImg from '../assets/Picture1.png';

const AboutDepartment = () => {
  return (
    <Box
      id="about" // Navigation anchor tag
      sx={{
        py: { xs: 8, md: 12 }, // Top & bottom vertical padding
        backgroundColor: '#FFFFFF', // Clean White background
        position: 'relative', // Relative positioning
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        <Box
          sx={{
            display: 'flex', // Flex container
            flexDirection: { xs: 'column', lg: 'row' }, // Mobile vertical, Desktop horizontal side-by-side
            alignItems: 'center', // Center vertical alignment
            gap: { xs: 4, lg: 6 }, // Gap distance between image and text block
          }}
        >
          {/* -------------------------------------------------------------------------
              LEFT COLUMN: Founder Portrait Image Container
              Hospital founder picture: src/assets/Picture1.png
              ------------------------------------------------------------------------- */}
          <Box
            sx={{
              flex: { xs: '1 1 100%', lg: '0 0 410px' }, // Desktop width fixed ~410px
              width: '100%',
              maxWidth: 410, // Max width 410px
              mx: 'auto', // Centered alignment
            }}
          >
            <Box
              sx={{
                width: '100%', // 100% width
                aspectRatio: '481 / 646', // Founder picture aspect ratio (stretch aagadhu)
                borderRadius: '24px', // Rounded box frame corners
                overflow: 'hidden', // Cut sharp inner photo corners
                boxShadow: '0 20px 45px rgba(31, 42, 68, 0.16)', // Deep elevation box shadow
                border: '1px solid rgba(237, 1, 143, 0.15)', // Faint pink border frame line
                backgroundColor: '#1F2A44', // Dark navy background behind image
                display: 'block',
                position: 'relative',
              }}
            >
              <Box
                component="img" // HTML img tag
                src={founderImg} // Founder photo import file location
                alt="Raja Sir Ramasamy Mudaliar - Founder" // Accessibility alt name
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover', // Clean cover fit
                  display: 'block',
                  transform: 'scale(1.05)', // Subtle 5% zoom effect
                  transformOrigin: 'center center',
                }}
              />
            </Box>
          </Box>

          {/* -------------------------------------------------------------------------
              RIGHT COLUMN: Hospital History & Narrative Text Block
              ------------------------------------------------------------------------- */}
          <Box sx={{ flex: 1 }}>
            {/* Overline Pink Tag Header */}
            <Typography
              variant="overline"
              sx={{
                color: '#ED018F', // Bright Pink Tag Color
                fontWeight: 800, // Extra bold
                letterSpacing: '0.18em', // Wide letter space
                fontSize: { xs: '0.85rem', sm: '0.95rem' }, // Subtitle text size
                display: 'block',
                mb: 0.8, // Bottom gap
              }}
            >
              ABOUT OUR HOSPITAL
            </Typography>

            {/* Main Title Heading */}
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Times New Roman", Times, serif', // Classic serif title font
                fontWeight: 800, // Bold weight
                color: '#1F2A44', // Navy Blue Color
                fontSize: { xs: '1.8rem', sm: '2.3rem', md: '2.75rem' }, // Main heading font size
                lineHeight: 1.2,
                mb: 0.5,
                textTransform: 'uppercase', // Uppercase letters
              }}
            >
              GOVT RSRM LYING-IN HOSPITAL
            </Typography>

            {/* Subtitle Heading */}
            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 700,
                color: '#5C5A66', // Medium Grey Color
                fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.6rem' }, // Subtitle size
                mb: 0.5,
              }}
            >
              Yesterday and Today
            </Typography>

            {/* Establishment Years Subtitle */}
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: '#1F2A44',
                fontSize: { xs: '1.0rem', md: '1.15rem' },
                mb: 2.5,
              }}
            >
              (1880–2026)
            </Typography>

            {/* Main Narrative Paragraph */}
            <Typography
              variant="body1"
              sx={{
                color: '#4A4856', // Paragraph text dark color
                fontSize: { xs: '0.95rem', sm: '1.025rem' }, // Paragraph font size
                lineHeight: 1.75, // Comfortable line reading height
                mb: 3, // Bottom gap
                textAlign: 'justify', // Justified text alignment
              }}
            >
              This hospital by name denotes was founded by Raja Sir Ramasamy Mudaliar in the year 1880. It is reliably reported that while Sir Ramasamy Mudaliar was passing towards Thiruvottriyur one day through the Vicinity in a coach vehicle, saw an impoverished woman in advanced stage of pregnancy lying on the road side, surrounded by a group of labourers and seeing her pitiable condition, the great philanthropist that he was, decided to build a hospital in this locality to help and relieve the sufferings of the poor labourers. So, he built the original Government RSRM Hospital at Monegar choultry Road in 1880. Later in 1914, he presented the hospital to the Corporation of Madras catering to the medical needs of the Labour Class and the Poorer Class of the population and it caters to the needs of patient residing, in the following areas of North Madras. That’s how we got the name of Govt RSRM Lying in Hospital.
            </Typography>

            {/* Action Button */}
            <Button
              variant="outlined" // Bordered outline button
              endIcon={<ArrowForwardIcon />}
              sx={{
                borderColor: 'rgba(61, 24, 86, 0.35)', // Faint purple border
                color: '#3D1856', // Dark Purple Text
                py: 1.3,
                px: 3.5,
                fontSize: '0.8rem',
                fontWeight: 700,
                borderRadius: '30px', // Capsule rounded shape
                '&:hover': {
                  borderColor: '#3D1856',
                  backgroundColor: 'rgba(61, 24, 86, 0.05)',
                },
              }}
            >
              KNOW MORE ABOUT US
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutDepartment;
