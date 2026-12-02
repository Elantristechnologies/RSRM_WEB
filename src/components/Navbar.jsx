import React, { useState, useEffect } from 'react';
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
import CrestLogo from './CrestLogo';
import Sidebar from './Sidebar';
// =================================================================================
// NAVIGATION MENU ITEMS ARRAY:
// =================================================================================
const navItems = [
  { label: 'HOME', href: '#home', path: '/' },
  { label: 'CLINICAL SERVICES', href: '#services', path: '/services' },
  { label: 'RESEARCH & PUBLICATIONS', href: '#research', path: '/research' },
  { label: 'NEWS & EVENTS', href: '#news', path: '/news-events' },
  { label: 'HOSPITAL DATA OVERVIEW', href: '#hospital-data', path: '/hospital-data' },
  { label: 'CONTACT', href: '#contact', path: '/' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('isLoggedIn') === 'true');
  const [userName, setUserName] = useState(() => localStorage.getItem('userName') || '');

// Keep sync with localStorage whenever navigating
useEffect(() => {
  setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
  setUserName(localStorage.getItem('userName') || '');
}, [location.pathname]);
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (item) => {
    setMobileOpen(false);

    if (item.path === '/services') {
      navigate('/services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (item.path === '/research') {
      navigate('/research');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (item.path === '/news-events') {
      navigate('/news-events');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (item.path === '/hospital-data') {
      navigate('/hospital-data');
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

  // Active state evaluation helper
  const checkIsActive = (item) => {
    if (location.pathname === '/services') {
      return item.path === '/services';
    }
    if (location.pathname === '/research') {
      return item.path === '/research';
    }
    if (location.pathname === '/news-events') {
      return item.path === '/news-events';
    }
    if (location.pathname === '/hospital-data') {
      return item.path === '/hospital-data';
    }
    if (location.pathname === '/') {
      return item.label === 'HOME';
    }
    return false;
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid rgba(61, 24, 86, 0.08)',
        boxShadow: '0 4px 20px rgba(61, 24, 86, 0.06)',
        color: '#1F2A44',
        zIndex: 1200,
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2, sm: 3, md: 5, lg: 6 }, width: '100%' }}>
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 74 }, justifyContent: 'space-between' }}>
                    {/* HEADER TOP-LEFT: Brand Emblem Logo & Hospital Title */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1.0, sm: 1.5 },
            }}
          >
            {/* MORE / SIDEBAR MENU BUTTON (Placed right before the hospital emblem) */}
            <IconButton
              onClick={() => setSidebarOpen(true)}
              title="More Options / Menu"
              aria-label="open sidebar menu"
              sx={{
                color: '#3D1856',
                backgroundColor: 'rgba(61, 24, 86, 0.05)',
                borderRadius: '10px',
                p: { xs: 0.7, sm: 0.9 },
                transition: 'all 0.22s ease',
                '&:hover': {
                  backgroundColor: 'rgba(237, 1, 143, 0.1)',
                  color: '#ED018F',
                  transform: 'scale(1.05)',
                },
              }}
            >
              <MenuIcon sx={{ fontSize: { xs: 22, sm: 25 } }} />
            </IconButton>

            {/* Hospital Emblem Logo */}
            <Box
              onClick={() => handleNavClick({ label: 'HOME', href: '#home', path: '/' })}
              sx={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'transform 0.2s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
              title="Govt RSRM Lying-in Hospital"
            >
              <CrestLogo size={46} />
            </Box>
            {/* Hospital Title (Clicking returns to Home) */}
            <Box
              onClick={() => handleNavClick({ label: 'HOME', href: '#home', path: '/' })}
              sx={{ cursor: 'pointer' }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '0.68rem', sm: '0.8rem' },
                  lineHeight: 1.15,
                  color: '#1F2A44',
                  letterSpacing: '0.04em',
                }}
              >
                GOVT RSRM
              </Typography>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '0.62rem', sm: '0.72rem' },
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
                  fontSize: { xs: '0.52rem', sm: '0.62rem' },
                  color: '#5C5A66',
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                }}
              >
                ROYAPURAM, CHENNAI-13
              </Typography>
            </Box>
          </Box>

          {/* HEADER DESKTOP MENU & SEARCH BAR */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 1, alignItems: 'center' }}>
            {/* Horizontal List of Navigation Buttons */}
            {navItems.map((item) => {
              const isActive = checkIsActive(item);
              return (
                <Button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  sx={{
                    color: isActive ? '#ED018F' : '#1F2A44',
                    fontSize: { lg: '0.675rem', xl: '0.725rem' },
                    fontWeight: isActive ? 800 : 700,
                    letterSpacing: '0.03em',
                    px: { lg: 0.8, xl: 1.1 },
                    py: 0.8,
                    borderRadius: 2,
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    '&:hover': {
                      backgroundColor: 'rgba(192, 41, 143, 0.08)',
                      color: '#ED018F',
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
{isLoggedIn ? (
  <Box sx={{ display: 'flex', alignItems: 'center', ml: 1, gap: 1 }}>
    {/* Logged in badge */}
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.8,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        border: '1px solid rgba(0, 200, 83, 0.35)',
        px: 1.4,
        py: 0.5,
        borderRadius: '50px',
      }}
    >
      <Box sx={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#00C853' }} />
      <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: '#1F2A44', letterSpacing: '0.04em' }}>
        {userName ? userName.toUpperCase() : 'LOGGED IN'}
      </Typography>
    </Box>

    {/* Log Out Button */}
    <Button
      onClick={() => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('userName');
        localStorage.removeItem('userDesignation');
        setIsLoggedIn(false);
        setUserName('');
        navigate('/');
        window.location.reload();
      }}
      variant="contained"
      sx={{
        backgroundColor: '#ED018F',
        color: '#FFFFFF',
        fontSize: '0.70rem',
        fontWeight: 700,
        borderRadius: '50px',
        px: 2,
        py: 0.7,
        whiteSpace: 'nowrap',
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        boxShadow: 'none',
        '&:hover': {
          backgroundColor: '#C0298F',
          boxShadow: '0 4px 12px rgba(237, 1, 143, 0.3)',
        },
      }}
    >
      Log Out
    </Button>
  </Box>
) : (
  /* Normal Sign In Button */
  <Button
    onClick={() => navigate('/signin')}
    variant="contained"
    sx={{
      backgroundColor: '#3D1856',
      color: '#FFFFFF',
      fontSize: '0.70rem',
      fontWeight: 700,
      borderRadius: '50px',
      px: 2,
      py: 0.7,
      ml: 1,
      whiteSpace: 'nowrap',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      boxShadow: 'none',
      '&:hover': {
        backgroundColor: '#ED018F',
        boxShadow: '0 4px 12px rgba(237, 1, 143, 0.3)',
      },
    }}
  >
    Sign Up / Sign In
  </Button>
)}       
          </Box>

          {/* HEADER MOBILE MENU: Hamburger Icon */}
          <Box sx={{ display: { xs: 'flex', lg: 'none' }, alignItems: 'center' }}>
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
            sx: { width: 300, backgroundColor: '#FFFFFF' },
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1F2A44', fontSize: '0.9rem' }}>
            NAVIGATION & SEARCH
          </Typography>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />

        {/* Mobile Login / Logout Button */}
        <Box sx={{ p: 2 }}>
          {isLoggedIn ? (
            <Button
              fullWidth
              onClick={() => {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                localStorage.removeItem('userName');
                localStorage.removeItem('userDesignation');
                setMobileOpen(false);
                setIsLoggedIn(false);
                setUserName('');
                navigate('/');
                window.location.reload();
              }}
              variant="contained"
              sx={{
                backgroundColor: '#ED018F',
                color: '#FFFFFF',
                fontWeight: 700,
                borderRadius: '50px',
                py: 1.2,
                '&:hover': { backgroundColor: '#C0298F' },
              }}
            >
              Log Out (Staff Logged In)
            </Button>
          ) : (
            <Button
              fullWidth
              onClick={() => {
                setMobileOpen(false);
                navigate('/signin');
              }}
              variant="contained"
              sx={{
                backgroundColor: '#3D1856',
                color: '#FFFFFF',
                fontWeight: 700,
                borderRadius: '50px',
                py: 1.2,
                '&:hover': { backgroundColor: '#ED018F' },
              }}
            >
              Sign Up / Sign In
            </Button>
          )}
        </Box>

        <Divider />

        <List sx={{ pt: 1 }}>
          {navItems.map((item) => {
            const isActive = checkIsActive(item);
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
                <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            onClick={() => {
              setMobileOpen(false);
              navigate('/signin');
            }}
            variant="contained"
            sx={{
              backgroundColor: '#3D1856',
              color: '#FFFFFF',
              fontWeight: 700,
              borderRadius: '50px',
              py: 1.2,
              '&:hover': { backgroundColor: '#ED018F' },
            }}
          >
            Sign Up / Sign In
          </Button>
        </Box>
      </Drawer>
      {/* SIDEBAR DRAWER */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </AppBar >
  );
};

export default Navbar;

