import { useState } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Button,
  useMediaQuery,
  useTheme,
  Divider,
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import SearchIcon from '@mui/icons-material/Search';

export default function TopUtilityBar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        bgcolor: '#FFFFFF',
        color: '#0F1E3D',
        py: { xs: 1.2, md: 1.5 },
        px: { xs: 2, sm: 3, md: 3, lg: 4 },
        borderBottom: '1px solid #E5E7EB',
        width: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Left — Crest Logo + College Name + Gold Divider + Department */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: { xs: 1.5, md: 2.2 },
        }}
      >
        {/* RSRM Hospital Logo */}
        <Box
          component="img"
          src="/images/RSRM Hospital Logo.png"
          alt="Govt RSRM Lying In Hospital Logo"
          sx={{
            width: { xs: 44, md: 54 },
            height: { xs: 44, md: 54 },
            objectFit: 'contain',
            flexShrink: 0,
          }}
        />

        {/* Hospital Name */}
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: '"Playfair Display", "Times New Roman", serif',
              fontWeight: 800,
              fontSize: { sm: '0.95rem', md: '1.15rem' },
              color: '#0F1E3D',
              letterSpacing: '0.04em',
              lineHeight: 1.05,
              textTransform: 'uppercase',
            }}
          >
            Govt RSRM
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 700,
              fontSize: { sm: '0.58rem', md: '0.68rem' },
              color: '#0F1E3D',
              letterSpacing: '0.06em',
              lineHeight: 1.2,
              textTransform: 'uppercase',
            }}
          >
            Lying In Hospital
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 600,
              fontSize: '0.55rem',
              color: '#5C6470',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              display: 'block',
            }}
          >
            Royapuram, Chennai - 13
          </Typography>
        </Box>

        {/* Gold Vertical Divider */}
        <Divider
          orientation="vertical"
          flexItem
          sx={{
            borderColor: '#C89B3C',
            borderRightWidth: 1.5,
            mx: { sm: 0.5, md: 1 },
            height: 38,
            alignSelf: 'center',
            display: { xs: 'none', sm: 'block' },
          }}
        />

        {/* Department Name */}
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 700,
              fontSize: { sm: '0.68rem', md: '0.76rem' },
              color: '#0F1E3D',
              letterSpacing: '0.06em',
              lineHeight: 1.25,
              textTransform: 'uppercase',
            }}
          >
            Department of
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 800,
              fontSize: { sm: '0.75rem', md: '0.85rem' },
              color: '#0F1E3D',
              letterSpacing: '0.06em',
              lineHeight: 1.25,
              textTransform: 'uppercase',
            }}
          >
            Obstetrics & Gynaecology
          </Typography>
        </Box>
      </Box>

      {/* Right — Phone + Email + Admin Login + Search */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: { xs: 1.2, md: 2.5 },
        }}
      >
        {/* Phone */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 0.8,
          }}
        >
          <PhoneIcon sx={{ fontSize: 16, color: '#0F1E3D' }} />
          <Typography
            variant="body2"
            sx={{
              fontSize: '0.78rem',
              color: '#374151',
              fontWeight: 600,
              fontFamily: '"Inter", sans-serif',
            }}
          >
            +91 44 2598 7000
          </Typography>
        </Box>

        {/* Email */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 0.8,
          }}
        >
          <EmailIcon sx={{ fontSize: 16, color: '#0F1E3D' }} />
          <Typography
            variant="body2"
            sx={{
              fontSize: '0.78rem',
              color: '#374151',
              fontWeight: 600,
              fontFamily: '"Inter", sans-serif',
            }}
          >
            og@rsrmhospital.edu.in
          </Typography>
        </Box>

        {/* Admin Login Button */}
        <Button
          variant="contained"
          startIcon={<LockIcon sx={{ fontSize: '13px !important' }} />}
          sx={{
            bgcolor: '#0F1E3D',
            color: '#fff',
            borderRadius: 20,
            fontSize: { xs: '0.68rem', md: '0.73rem' },
            px: { xs: 1.6, md: 2 },
            py: 0.6,
            minHeight: 32,
            textTransform: 'none',
            fontWeight: 600,
            boxShadow: 'none',
            '&:hover': {
              bgcolor: '#13224A',
              boxShadow: '0 2px 8px rgba(15,30,61,0.2)',
            },
          }}
        >
          {isMobile ? '' : 'Admin Login'}
        </Button>

        {/* Search Icon */}
        <IconButton
          sx={{
            color: '#0F1E3D',
            p: 0.5,
            '&:hover': { bgcolor: 'rgba(15,30,61,0.06)' },
          }}
          size="small"
        >
          <SearchIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
