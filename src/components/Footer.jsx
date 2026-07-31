import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  IconButton,
  Fab,
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const socialIcons = [
  { icon: FacebookIcon, label: 'Facebook' },
  { icon: InstagramIcon, label: 'Instagram' },
  { icon: YouTubeIcon, label: 'YouTube' },
  { icon: LinkedInIcon, label: 'LinkedIn' },
];

const quickLinks = [
  'NIRF',
  'MUHS',
  'TN Dr. MGR Medical University',
  'Ministry of Health & Family Welfare',
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box component="footer">
      {/* Top Footer */}
      <Box
        sx={{
          bgcolor: '#F5F6F8',
          py: { xs: 5, md: 7 },
          borderTop: '1px solid #E8E9EC',
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
          <Grid container spacing={4}>
            {/* Address */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <LocationOnOutlinedIcon
                  sx={{ fontSize: 28, color: '#C89B3C', mt: 0.3, flexShrink: 0 }}
                />
                <Box>
                  <Typography
                    sx={{
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      color: 'primary.main',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      mb: 1.5,
                    }}
                  >
                    Address
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.82rem',
                      color: 'text.secondary',
                      lineHeight: 1.8,
                    }}
                  >
                    Stanley Medical College,
                    <br />
                    Old Jail Road, Broadway,
                    <br />
                    Chennai – 600 001,
                    <br />
                    Tamil Nadu, India.
                  </Typography>
                </Box>
              </Stack>
            </Grid>

            {/* Contact */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <PhoneOutlinedIcon
                  sx={{ fontSize: 28, color: '#C89B3C', mt: 0.3, flexShrink: 0 }}
                />
                <Box>
                  <Typography
                    sx={{
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      color: 'primary.main',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      mb: 1.5,
                    }}
                  >
                    Contact
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.82rem',
                      color: 'text.secondary',
                      lineHeight: 1.8,
                    }}
                  >
                    +91 44 2598 7000
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.82rem',
                      color: 'text.secondary',
                      lineHeight: 1.8,
                    }}
                  >
                    og@stanleymedicalcollege.edu.in
                  </Typography>
                </Box>
              </Stack>
            </Grid>

            {/* Quick Links */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <LinkOutlinedIcon
                  sx={{ fontSize: 28, color: '#C89B3C', mt: 0.3, flexShrink: 0 }}
                />
                <Box>
                  <Typography
                    sx={{
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      color: 'primary.main',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      mb: 1.5,
                    }}
                  >
                    Quick Links
                  </Typography>
                  {quickLinks.map((link) => (
                    <Typography
                      key={link}
                      variant="body2"
                      sx={{
                        fontSize: '0.82rem',
                        color: 'text.secondary',
                        lineHeight: 2,
                        cursor: 'pointer',
                        '&:hover': { color: '#C89B3C' },
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {link}
                    </Typography>
                  ))}
                </Box>
              </Stack>
            </Grid>

            {/* Follow Us */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <ShareOutlinedIcon
                  sx={{ fontSize: 28, color: '#C89B3C', mt: 0.3, flexShrink: 0 }}
                />
                <Box>
                  <Typography
                    sx={{
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      color: 'primary.main',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      mb: 1.5,
                    }}
                  >
                    Follow Us
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    {socialIcons.map((social) => {
                      const SocialIcon = social.icon;
                      return (
                        <IconButton
                          key={social.label}
                          aria-label={social.label}
                          sx={{
                            bgcolor: 'primary.main',
                            color: '#fff',
                            width: 36,
                            height: 36,
                            '&:hover': {
                              bgcolor: '#C89B3C',
                              transform: 'translateY(-2px)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          <SocialIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      );
                    })}
                  </Stack>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Bottom Navy Bar */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          py: { xs: 2, md: 2.5 },
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'center', md: 'center' }}
            spacing={1}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: '0.72rem',
                color: 'rgba(255,255,255,0.6)',
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              © 2026 Department of Obstetrics & Gynaecology, Stanley Medical
              College. All Rights Reserved.
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              divider={
                <Typography
                  sx={{
                    color: 'rgba(255,255,255,0.3)',
                    fontSize: '0.72rem',
                    mx: 0.5,
                  }}
                >
                  |
                </Typography>
              }
            >
              {['Privacy Policy', 'Terms & Conditions', 'Sitemap'].map(
                (item) => (
                  <Typography
                    key={item}
                    component="a"
                    href="#"
                    sx={{
                      fontSize: '0.72rem',
                      color: 'rgba(255,255,255,0.6)',
                      '&:hover': { color: '#C89B3C' },
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {item}
                  </Typography>
                )
              )}
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Back to Top Button */}
      <Fab
        onClick={scrollToTop}
        aria-label="Back to top"
        sx={{
          position: 'fixed',
          bottom: { xs: 16, md: 24 },
          right: { xs: 16, md: 24 },
          bgcolor: '#C89B3C',
          color: '#fff',
          width: 48,
          height: 48,
          boxShadow: '0 4px 20px rgba(200,155,60,0.4)',
          opacity: showBackToTop ? 1 : 0,
          visibility: showBackToTop ? 'visible' : 'hidden',
          transform: showBackToTop ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.3s ease',
          '&:hover': {
            bgcolor: '#D4A64A',
            transform: showBackToTop ? 'translateY(-3px)' : 'translateY(20px)',
          },
          zIndex: 1200,
        }}
      >
        <KeyboardArrowUpIcon sx={{ fontSize: 28 }} />
      </Fab>
    </Box>
  );
}
