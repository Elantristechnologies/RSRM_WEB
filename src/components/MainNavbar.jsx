import { useState } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const navLinks = [
  'HOME',
  'ABOUT US',
  'ACADEMICS',
  'FACULTY',
  'RESEARCH',
  'PUBLICATIONS',
  'EVENTS',
  'GALLERY',
  'DOWNLOADS',
  'CONTACT US',
];

const academicsSubmenu = [
  'UG Programs (MBBS)',
  'PG Programs (MS OBG)',
  'Fellowship Programs',
  'CME & Workshops',
  'Curriculum',
];

export default function MainNavbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);

  const handleAcademicsClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box
      sx={{
        bgcolor: '#fff',
        borderBottom: '1px solid #E8E9EC',
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        width: '100%',
        px: { xs: 2, sm: 3, md: 3, lg: 4 },
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isMobile ? 'space-between' : 'flex-start',
        height: { xs: 48, md: 52 },
      }}
    >
      {/* Mobile Hamburger */}
      {isMobile && (
        <IconButton
          onClick={() => setDrawerOpen(true)}
          sx={{ color: 'primary.main' }}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* Desktop Nav Links */}
      {!isMobile && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {navLinks.map((link) => (
            <Box key={link} sx={{ position: 'relative' }}>
              <Typography
                component="a"
                href="#"
                onClick={
                  link === 'ACADEMICS' ? handleAcademicsClick : undefined
                }
                sx={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'primary.main',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  px: 2,
                  py: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.3,
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  position: 'relative',
                  '&:hover': {
                    color: 'secondary.main',
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: '2px',
                    bgcolor: 'secondary.main',
                    transition: 'width 0.3s ease',
                  },
                  '&:hover::after': {
                    width: '60%',
                  },
                }}
              >
                {link}
                {link === 'ACADEMICS' && (
                  <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />
                )}
              </Typography>
            </Box>
          ))}
        </Box>
      )}

      {/* Mobile logo text */}
      {isMobile && (
        <Typography
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            fontSize: '0.85rem',
            color: 'primary.main',
          }}
        >
          OBG Department
        </Typography>
      )}

      {isMobile && <Box sx={{ width: 40 }} />}

      {/* Desktop Academics Dropdown */}
      <Menu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        PaperProps={{
          sx: {
            mt: 0.5,
            borderRadius: 2,
            boxShadow: '0 8px 32px rgba(15,30,61,0.12)',
            border: '1px solid #E8E9EC',
            minWidth: 220,
          },
        }}
      >
        {academicsSubmenu.map((item) => (
          <MenuItem
            key={item}
            onClick={handleMenuClose}
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontSize: '0.82rem',
              fontWeight: 500,
              color: 'primary.main',
              py: 1.2,
              px: 2.5,
              '&:hover': {
                bgcolor: 'rgba(200,155,60,0.08)',
                color: 'secondary.main',
              },
            }}
          >
            {item}
          </MenuItem>
        ))}
      </Menu>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: 'primary.main',
            color: '#fff',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: '1.1rem',
                color: '#C89B3C',
              }}
            >
              Menu
            </Typography>
            <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <List disablePadding>
            {navLinks.map((link) => {
              if (link === 'ACADEMICS') {
                return (
                  <Box key={link}>
                    <ListItemButton
                      onClick={() => setAcademicsOpen(!academicsOpen)}
                      sx={{
                        borderRadius: 1,
                        mb: 0.3,
                        '&:hover': { bgcolor: 'rgba(200,155,60,0.12)' },
                      }}
                    >
                      <ListItemText
                        primary={link}
                        primaryTypographyProps={{
                          fontFamily: '"Inter", sans-serif',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          letterSpacing: '0.06em',
                        }}
                      />
                      {academicsOpen ? (
                        <ExpandLess sx={{ color: '#C89B3C' }} />
                      ) : (
                        <ExpandMore sx={{ color: '#C89B3C' }} />
                      )}
                    </ListItemButton>
                    <Collapse in={academicsOpen}>
                      <List disablePadding sx={{ pl: 2 }}>
                        {academicsSubmenu.map((sub) => (
                          <ListItemButton
                            key={sub}
                            sx={{
                              borderRadius: 1,
                              py: 0.8,
                              '&:hover': { bgcolor: 'rgba(200,155,60,0.12)' },
                            }}
                            onClick={() => setDrawerOpen(false)}
                          >
                            <ListItemText
                              primary={sub}
                              primaryTypographyProps={{
                                fontSize: '0.78rem',
                                fontWeight: 400,
                                color: 'rgba(255,255,255,0.8)',
                              }}
                            />
                          </ListItemButton>
                        ))}
                      </List>
                    </Collapse>
                  </Box>
                );
              }
              return (
                <ListItemButton
                  key={link}
                  sx={{
                    borderRadius: 1,
                    mb: 0.3,
                    '&:hover': { bgcolor: 'rgba(200,155,60,0.12)' },
                  }}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemText
                    primary={link}
                    primaryTypographyProps={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                    }}
                  />
                </ListItemButton>
              );
            })}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}
