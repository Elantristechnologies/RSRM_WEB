import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Container,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import CrestLogo from './CrestLogo';

// =================================================================================
// NAVIGATION MENU ITEMS ARRAY:
// Edit this list to change menu button names or page links across the header.
// =================================================================================
const navItems = [
  { label: 'HOME', href: '#home', path: '/' },
  { label: 'ABOUT', href: '#about', path: '/' },
  { label: 'CLINICAL SERVICES', href: '#services', path: '/' },
  { label: 'FACULTY', href: '#faculty', path: '/' },
  { label: 'ACADEMICS', href: '#academics', path: '/' },
  { label: 'RESEARCH & PUBLICATIONS', href: '#research', path: '/research' },
  { label: 'NEWS & EVENTS', href: '#news', path: '/' },
  { label: 'GALLERY', href: '#gallery', path: '/' },
  { label: 'CONTACT', href: '#contact', path: '/' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (item) => {
    setMobileOpen(false);

    if (item.path === '/research') {
      navigate('/research');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(item.href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <AppBar
      position="fixed" // Top screen la sticky fix panna
      elevation={0}
      sx={{
        top: 0, // Top edge 0
        left: 0, // Left edge 0
        right: 0, // Right edge 0
        width: '100%', // Full screen width
        backgroundColor: '#FFFFFF', // Clean White navbar background
        borderBottom: '1px solid rgba(61, 24, 86, 0.08)', // Bottom divider line
        boxShadow: '0 4px 20px rgba(61, 24, 86, 0.06)', // Soft header shadow
        color: '#1F2A44', // Dark Navy text color
        zIndex: 1200, // Top layer z-index overlay (1200)
      }}
    >
      {/* Main Header / Brand & Nav Links Container */}
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 74 }, justifyContent: 'space-between' }}>
          
          {/* HEADER TOP-LEFT: Brand Emblem Logo & Hospital Title */}
          <Box
            sx={{
              display: 'flex', // Flexbox row layout
              alignItems: 'center', // Vertically center align logo & title text
              cursor: 'pointer', // Pointer cursor on click
              gap: { xs: 1.5, sm: 2 }, // Gap between crest logo and title text
            }}
            onClick={() => handleNavClick({ label: 'HOME', href: '#home', path: '/' })}
          >
            <CrestLogo size={48} /> {/* Navbar Logo size 48px */}
            
            {/* Institution Title Texts */}
            <Box>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800, // Extra bold title text
                  fontSize: { xs: '0.7rem', sm: '0.825rem' }, // Responsive title size
                  lineHeight: 1.15,
                  color: '#1F2A44', // Navy text color
                  letterSpacing: '0.04em',
                }}
              >
                GOVT RSRM
              </Typography>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '0.65rem', sm: '0.75rem' },
                  lineHeight: 1.15,
                  color: '#1F2A44',
                  letterSpacing: '0.04em',
                }}
              >
                LYING IN HOSPITAL
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  fontSize: { xs: '0.55rem', sm: '0.65rem' }, // Small location subtitle font size
                  color: '#5C5A66', // Grey text color
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                }}
              >
                ROYAPURAM, CHENNAI-13
              </Typography>
            </Box>
          </Box>

          {/* HEADER DESKTOP MENU: Horizontal List of Navigation Buttons */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 0.5, alignItems: 'center' }}>
            {navItems.map((item) => {
              const isActive = item.path === '/research' && location.pathname === '/research';
              return (
                <Button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  sx={{
                    color: isActive ? '#ED018F' : '#1F2A44', // Active page button bright pink
                    fontSize: '0.725rem', // Navigation button text size
                    fontWeight: isActive ? 800 : 700, // Bold weight
                    letterSpacing: '0.04em',
                    px: 1.2, // Horizontal button padding
                    py: 1, // Vertical button padding
                    borderRadius: 2, // Rounded corners
                    textTransform: 'uppercase', // Uppercase menu titles
                    '&:hover': {
                      backgroundColor: 'rgba(192, 41, 143, 0.08)', // Light pink hover background
                      color: '#ED018F', // Pink text on hover
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          {/* HEADER MOBILE MENU: Hamburger Icon Button */}
          <Box sx={{ display: { xs: 'flex', lg: 'none' } }}>
            <IconButton
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ color: '#3D1856' }}
            >
              <MenuIcon fontSize="medium" />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* MOBILE DRAWER MENU: Slide-out menu for mobile screens */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          backdrop: { keepMounted: true },
          paper: {
            sx: { width: 280, backgroundColor: '#FFFFFF' },
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#3D1856' }}>
            NAVIGATION
          </Typography>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ pt: 1 }}>
          {navItems.map((item) => {
            const isActive = item.path === '/research' && location.pathname === '/research';
            return (
              <ListItem key={item.label} disablePadding>
                <ListItemButton onClick={() => handleNavClick(item)}>
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: {
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: isActive ? '#ED018F' : '#1F2A44',
                        letterSpacing: '0.05em',
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
