import { Box, Container, Typography, Button, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Hero() {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: 'auto', md: '580px', lg: '640px' },
        display: 'flex',
        alignItems: 'stretch',
        overflow: 'hidden',
      }}
    >
      {/* Navy background layer */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          bgcolor: 'primary.main',
          zIndex: 0,
        }}
      />

      {/* Right side — heritage building image (desktop) */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: { xs: '100%', md: '55%' },
          height: '100%',
          zIndex: 1,
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Box
          component="img"
          src="/images/hero-building.png"
          alt="Govt RSRM Lying In Hospital Building"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
        {/* Gradient overlay from left */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background:
              'linear-gradient(to right, #0F1E3D 0%, #0F1E3D 20%, rgba(15,30,61,0.85) 45%, rgba(15,30,61,0.4) 75%, rgba(15,30,61,0.15) 100%)',
          }}
        />
      </Box>

      {/* Mobile background image */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          display: { xs: 'block', md: 'none' },
        }}
      >
        <Box
          component="img"
          src="/images/hero-building.png"
          alt="Govt RSRM Lying In Hospital"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(15,30,61,0.92)',
          }}
        />
      </Box>

      {/* Content */}
      <Container
        maxWidth={false}
        sx={{
          position: 'relative',
          zIndex: 2,
          pt: { xs: 7, sm: 8, md: 10, lg: 12 },
          pb: { xs: 9, sm: 10, md: 12, lg: 14 },
          px: { xs: 3, sm: 4, md: 6, lg: 8 },
        }}
      >
        <Box sx={{ maxWidth: { xs: '100%', md: '650px', lg: '720px' } }}>
          {/* Welcome Label */}
          <Typography
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 700,
              fontSize: { xs: '0.82rem', md: '0.78rem' },
              color: '#C89B3C',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              mb: 2,
            }}
          >
            Welcome to
          </Typography>

          {/* Main Heading */}
          <Typography
            variant="h1"
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
              fontSize: { xs: '2.2rem', sm: '2.5rem', md: '2.8rem', lg: '3.2rem' },
              color: '#fff',
              lineHeight: 1.18,
              mb: 2.5,
              whiteSpace: { xs: 'normal', sm: 'pre-line' },
            }}
          >
            Department of
            <br />
            Obstetrics & Gynaecology
          </Typography>

          {/* Gold Divider */}
          <Box
            sx={{
              width: 70,
              height: 3.5,
              bgcolor: '#C89B3C',
              borderRadius: 2,
              mb: 2.5,
            }}
          />

          {/* Hospital Name */}
          <Typography
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 600,
              fontSize: { xs: '1.25rem', md: '1.35rem' },
              color: '#C89B3C',
              mb: 2,
            }}
          >
            Govt RSRM Lying In Hospital, Royapuram, Chennai - 13
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontSize: { xs: '0.98rem', md: '0.98rem' },
              color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.7,
              mb: 4.5,
              maxWidth: 480,
            }}
          >
            Committed to excellence in Women's Health, Education, Research and
            Compassionate Care.
          </Typography>

          {/* Buttons */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
          >
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon sx={{ fontSize: '18px !important' }} />}
              sx={{
                bgcolor: '#C89B3C',
                color: '#fff',
                fontWeight: 700,
                fontSize: { xs: '0.82rem', md: '0.78rem' },
                px: { xs: 3.5, md: 3.5 },
                py: { xs: 1.5, md: 1.4 },
                borderRadius: 30,
                letterSpacing: '0.08em',
                boxShadow: '0 4px 20px rgba(200,155,60,0.35)',
                '&:hover': {
                  bgcolor: '#D4A64A',
                  boxShadow: '0 6px 28px rgba(200,155,60,0.45)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              About Our Department
            </Button>
            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon sx={{ fontSize: '18px !important' }} />}
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.55)',
                fontWeight: 700,
                fontSize: { xs: '0.82rem', md: '0.78rem' },
                px: { xs: 3.5, md: 3.5 },
                py: { xs: 1.5, md: 1.4 },
                borderRadius: 30,
                letterSpacing: '0.08em',
                '&:hover': {
                  borderColor: '#C89B3C',
                  bgcolor: 'rgba(200,155,60,0.1)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Academic Programs
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
