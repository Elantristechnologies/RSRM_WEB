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
  Paper,
  InputBase,
  ClickAwayListener,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import CrestLogo from './CrestLogo';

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

// =================================================================================
// SEARCH INDEX DATASET FOR LIVE QUICK SEARCH:
// =================================================================================
const searchIndex = [
  { title: 'Hospital Data Overview', category: 'Analytics & Data', path: '/hospital-data', section: '' },
  { title: 'Department of OBG', category: 'Clinical Services', path: '/services', section: '#services' },
  { title: 'Department of Paediatrics', category: 'Clinical Services', path: '/services', section: '#services' },
  { title: 'Department of Anaesthesia', category: 'Clinical Services', path: '/services', section: '#services' },
  { title: 'Department of Radiology', category: 'Clinical Services', path: '/services', section: '#services' },
  { title: 'Central Lab', category: 'Clinical Services', path: '/services', section: '#services' },
  { title: 'Blood Bank', category: 'Clinical Services', path: '/services', section: '#services' },
  { title: 'Department Staff Strength', category: 'Staff Analytics', path: '/services', section: '#services' },
  { title: 'Interactive Floor Map', category: 'Hospital Map', path: '/services', section: '#services' },
  { title: 'Government Schemes & Benefits', category: 'Welfare', path: '/services', section: '#services' },
  { title: 'Research & Publications', category: 'Academics', path: '/research', section: '' },
  { title: 'News & Announcements', category: 'News & Events', path: '/news-events', section: '' },
  { title: 'Construction Under Process', category: 'Infrastructure', path: '/news-events', section: '' },
  { title: 'Amma Canteen Menu & Timings', category: 'Facilities', path: '/', section: '#public-awareness' },
  { title: 'Hospital Address & Directions', category: 'Contact', path: '/', section: '#contact' },
  { title: 'Call Us & Enquiries', category: 'Contact', path: '/', section: '#contact' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();
  const location = useLocation();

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

  const handleSearchResultClick = (result) => {
    setSearchOpen(false);
    setSearchQuery('');
    setMobileOpen(false);

    if (result.path !== location.pathname) {
      navigate(result.path);
      if (result.section) {
        setTimeout(() => {
          const el = document.querySelector(result.section);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (result.section) {
      const el = document.querySelector(result.section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredResults = searchQuery.trim()
    ? searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : [];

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
              cursor: 'pointer',
              gap: { xs: 1.2, sm: 1.8 },
            }}
            onClick={() => handleNavClick({ label: 'HOME', href: '#home', path: '/' })}
          >
            <CrestLogo size={46} />

            <Box>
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

            {/* Desktop Navbar Interactive Search Input */}
            <Box sx={{ position: 'relative', ml: 1 }}>
              <Paper
                elevation={0}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  width: { lg: 190, xl: 220 },
                  px: 1.2,
                  py: 0.4,
                  borderRadius: '20px',
                  backgroundColor: '#FAFAFC',
                  border: '1.5px solid rgba(192, 41, 143, 0.25)',
                  transition: 'all 0.25s ease',
                  '&:focus-within': {
                    borderColor: '#ED018F',
                    boxShadow: '0 0 0 3px rgba(237, 1, 143, 0.12)',
                    width: { lg: 230, xl: 260 },
                    backgroundColor: '#FFFFFF',
                  },
                }}
              >
                <SearchIcon sx={{ color: '#ED018F', fontSize: 18, mr: 0.6 }} />
                <InputBase
                  placeholder="Search website..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  sx={{
                    fontSize: '0.775rem',
                    fontWeight: 600,
                    color: '#1F2A44',
                    width: '100%',
                    fontFamily: 'Inter, sans-serif',
                  }}
                />
                {searchQuery && (
                  <IconButton size="small" onClick={() => setSearchQuery('')} sx={{ p: 0.2 }}>
                    <ClearIcon sx={{ fontSize: 15 }} />
                  </IconButton>
                )}
              </Paper>

              {/* Quick Search Live Results Dropdown */}
              {searchOpen && searchQuery.trim() && (
                <ClickAwayListener onClickAway={() => setSearchOpen(false)}>
                  <Paper
                    elevation={8}
                    sx={{
                      position: 'absolute',
                      top: '115%',
                      right: 0,
                      width: 280,
                      maxHeight: 340,
                      overflowY: 'auto',
                      borderRadius: '14px',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid rgba(192, 41, 143, 0.2)',
                      boxShadow: '0 12px 36px rgba(31, 26, 77, 0.15)',
                      zIndex: 1300,
                      p: 1,
                    }}
                  >
                    {filteredResults.length > 0 ? (
                      <List disablePadding>
                        {filteredResults.map((result, idx) => (
                          <ListItem
                            key={idx}
                            onClick={() => handleSearchResultClick(result)}
                            sx={{
                              py: 1,
                              px: 1.5,
                              borderRadius: '8px',
                              cursor: 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-start',
                              transition: 'all 0.15s ease',
                              '&:hover': {
                                backgroundColor: '#FDF0F7',
                              },
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', mb: 0.3 }}>
                              <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', color: '#1F2A44' }}>
                                {result.title}
                              </Typography>
                              <Chip
                                label={result.category}
                                size="small"
                                sx={{
                                  backgroundColor: '#FDF0F7',
                                  color: '#ED018F',
                                  fontWeight: 700,
                                  fontSize: '0.625rem',
                                  height: '18px',
                                }}
                              />
                            </Box>
                          </ListItem>
                        ))}
                      </List>
                    ) : (
                      <Box sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="body2" sx={{ color: '#888', fontSize: '0.8rem' }}>
                          No results found for "{searchQuery}"
                        </Typography>
                      </Box>
                    )}
                  </Paper>
                </ClickAwayListener>
              )}
            </Box>
          </Box>

          {/* HEADER MOBILE MENU: Hamburger & Search Icon */}
          <Box sx={{ display: { xs: 'flex', lg: 'none' }, alignItems: 'center', gap: 0.5 }}>
            <IconButton
              aria-label="open search"
              onClick={handleDrawerToggle}
              sx={{ color: '#ED018F' }}
            >
              <SearchIcon fontSize="medium" />
            </IconButton>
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

        {/* Mobile Search Bar inside Drawer */}
        <Box sx={{ p: 2 }}>
          <Paper
            elevation={0}
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: 1.5,
              py: 0.5,
              borderRadius: '12px',
              backgroundColor: '#FAFAFC',
              border: '1.5px solid rgba(192, 41, 143, 0.25)',
            }}
          >
            <SearchIcon sx={{ color: '#ED018F', fontSize: 20, mr: 1 }} />
            <InputBase
              placeholder="Search website..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1F2A44', width: '100%' }}
            />
            {searchQuery && (
              <IconButton size="small" onClick={() => setSearchQuery('')}>
                <ClearIcon sx={{ fontSize: 16 }} />
              </IconButton>
            )}
          </Paper>

          {/* Mobile Search Results */}
          {searchQuery.trim() && (
            <Box sx={{ mt: 1.5, maxHeight: 200, overflowY: 'auto' }}>
              {filteredResults.map((result, idx) => (
                <Box
                  key={idx}
                  onClick={() => handleSearchResultClick(result)}
                  sx={{
                    p: 1,
                    mb: 0.5,
                    borderRadius: '8px',
                    backgroundColor: '#FDF0F7',
                    cursor: 'pointer',
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', color: '#1F2A44' }}>
                    {result.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#ED018F', fontWeight: 600 }}>
                    {result.category}
                  </Typography>
                </Box>
              ))}
            </Box>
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
      </Drawer>
    </AppBar>
  );
};

export default Navbar;

