// =================================================================================
// WEBSITE FOOTER COMPONENT (src/components/Footer.jsx):
// Renders the bottom footer bar containing logo emblem, copyright text,
// privacy policy links, social media handles, and scroll-to-top button.
// =================================================================================
import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  IconButton,
  Stack,
} from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import CrestLogo from './CrestLogo';
import GalleryContact from './GalleryContact';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Box component="footer">
      {/* 1. Common Hospital Location, Map & Contact Form Section */}
      <GalleryContact />

      {/* 2. Common Bottom Copyright & Social Links Bar */}
      <Box
        sx={{
          backgroundColor: '#F5EFFB', // Soft purple footer background
          color: '#1F2A44', // Dark Navy text color
          py: { xs: 3, md: 2.5 }, // Vertical padding
          borderTop: '1px solid rgba(61, 24, 86, 0.08)', // Faint top border divider line
        }}
      >
        <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
          <Box
            sx={{
              display: 'flex', // Flexbox container
              flexDirection: { xs: 'column', md: 'row' }, // Mobile column, Desktop row
              alignItems: 'center', // Center align items
              justifyContent: 'space-between', // Space between logo, links, and scroll button
              gap: 2, // Space gap
            }}
          >
            {/* Left: Crest Logo + Copyright */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2, // Gap between crest logo icon and copyright text
                justifyContent: { xs: 'center', md: 'flex-start' },
              }}
            >
              <CrestLogo size={40} /> {/* Footer logo size 40px */}
              <Typography
                variant="caption"
                sx={{
                  color: '#3D1856', // Purple text color
                  fontSize: { xs: '0.725rem', sm: '0.775rem' }, // Copyright text size
                  fontWeight: 600, // Medium bold font
                  lineHeight: 1.35,
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                © 2026 Department of Obstetrics & Gynaecology,
                <br />
                Govt RSRM Lying In Hospital. All Rights Reserved.
              </Typography>
            </Box>

            {/* Center: Navigation Links */}
            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <Link
                href="#privacy"
                underline="hover"
                sx={{
                  color: '#3D1856', // Link color
                  fontSize: '0.775rem',
                  fontWeight: 600,
                  '&:hover': { color: '#C0298F' }, // Hover color pink
                }}
              >
                Privacy Policy
              </Link>
              <Typography variant="caption" sx={{ color: 'rgba(61, 24, 86, 0.4)' }}>
                |
              </Typography>
              <Link
                href="#terms"
                underline="hover"
                sx={{
                  color: '#3D1856',
                  fontSize: '0.775rem',
                  fontWeight: 600,
                  '&:hover': { color: '#C0298F' },
                }}
              >
                Terms & Conditions
              </Link>
              <Typography variant="caption" sx={{ color: 'rgba(61, 24, 86, 0.4)' }}>
                |
              </Typography>
              <Link
                href="#sitemap"
                underline="hover"
                sx={{
                  color: '#3D1856',
                  fontSize: '0.775rem',
                  fontWeight: 600,
                  '&:hover': { color: '#C0298F' },
                }}
              >
                Sitemap
              </Link>
            </Stack>

            {/* Right: Social Follow Us Icons + Scroll-To-Top Button */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                justifyContent: { xs: 'center', md: 'flex-end' },
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: '#3D1856',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  fontSize: '0.7rem',
                  mr: 0.5,
                }}
              >
                FOLLOW US
              </Typography>

              {[
                { icon: <FacebookIcon sx={{ fontSize: 16 }} />, key: 'fb' },
                { icon: <InstagramIcon sx={{ fontSize: 16 }} />, key: 'ig' },
                { icon: <YouTubeIcon sx={{ fontSize: 16 }} />, key: 'yt' },
                { icon: <LinkedInIcon sx={{ fontSize: 16 }} />, key: 'in' },
              ].map((item) => (
                <IconButton
                  key={item.key}
                  size="small"
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    color: '#3D1856',
                    border: '1px solid rgba(61, 24, 86, 0.15)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: '#C0298F',
                      color: '#FFFFFF',
                      borderColor: '#C0298F',
                    },
                  }}
                >
                  {item.icon}
                </IconButton>
              ))}

              {/* Scroll-To-Top Circular Button */}
              <IconButton
                onClick={scrollToTop}
                size="small"
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  color: '#3D1856',
                  border: '1px solid rgba(61, 24, 86, 0.2)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  ml: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#3D1856',
                    color: '#FFFFFF',
                  },
                }}
              >
                <KeyboardArrowUpIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Footer;
