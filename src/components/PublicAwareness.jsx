// =================================================================================
// PUBLIC AWARENESS & HOSPITAL FACILITIES SECTION (src/components/PublicAwareness.jsx):
// Renders the 2-column grid section:
// - Left Card: AMMA CANTEEN (Subsidized food schedule for patient attendants)
// - Right Card: CONSTRUCTION PROJECTS UNDER PROCESS (New infrastructure builds)
// =================================================================================
import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
} from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import EngineeringIcon from '@mui/icons-material/Engineering';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import NightsStayIcon from '@mui/icons-material/NightsStay';
import ConstructionIcon from '@mui/icons-material/Construction';

const PublicAwareness = () => {
  return (
    <Box
      id="public-awareness"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#FAFAFC',
        borderTop: '1px solid rgba(61, 24, 86, 0.06)',
        borderBottom: '1px solid rgba(61, 24, 86, 0.06)',
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="overline"
            sx={{
              color: '#C0298F',
              fontWeight: 800,
              letterSpacing: '0.18em',
              fontSize: { xs: '0.85rem', sm: '0.95rem' },
              display: 'block',
              mb: 0.8,
            }}
          >
            PUBLIC AWARENESS & HOSPITAL FACILITIES
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 800,
              color: '#1F2A44',
              fontSize: { xs: '1.8rem', sm: '2.4rem', md: '2.8rem' },
              lineHeight: 1.2,
              mb: 1,
              textTransform: 'uppercase',
            }}
          >
            Hospital Welfare Services & Projects
          </Typography>
        </Box>

        {/* 2-Column Grid: Left (AMMA CANTEEN) & Right (CONSTRUCTION UNDER PROCESS) */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: { xs: 3, md: 4, lg: 5 },
            width: '100%',
          }}
        >
          {/* Left Side: AMMA CANTEEN Card */}
          <Card
            elevation={0}
            sx={{
              borderRadius: '24px',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(192, 41, 143, 0.2)',
              boxShadow: '0 8px 24px rgba(61, 24, 86, 0.04)',
              p: { xs: 3, sm: 4 },
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.35s ease',
              '&:hover': {
                boxShadow: '0 16px 36px rgba(61, 24, 86, 0.1)',
                borderColor: '#ED018F',
              },
            }}
          >
            <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
              {/* Header Title */}
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontWeight: 800,
                    color: '#ED018F',
                    fontSize: { xs: '1.5rem', sm: '1.9rem', md: '2.1rem' },
                    lineHeight: 1.2,
                    mb: 0.8,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1.2,
                  }}
                >
                  <RestaurantMenuIcon sx={{ fontSize: { xs: '1.8rem', sm: '2.2rem' }, color: '#ED018F' }} />
                  AMMA CANTEEN
                </Typography>

                <Chip
                  label="Govt RSRM Amma Unavagam"
                  sx={{
                    backgroundColor: '#FDF0F7',
                    color: '#ED018F',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: '20px',
                    border: '1px solid rgba(237, 1, 143, 0.25)',
                  }}
                />
              </Box>

              <Divider sx={{ mb: 3, borderColor: 'rgba(192, 41, 143, 0.15)' }} />

              {/* Meal Menu Sections */}
              <Stack spacing={3}>
                {/* Breakfast */}
                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 800,
                      color: '#C0298F',
                      fontSize: '1.05rem',
                      mb: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <WbSunnyIcon sx={{ color: '#F57C00', fontSize: 20 }} />
                    Breakfast
                  </Typography>
                  <Stack spacing={1.2} sx={{ pl: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.95rem' }}>
                        Idli
                      </Typography>
                      <Chip label="Rs 1" size="small" sx={{ backgroundColor: '#E8F5E9', color: '#2E7D32', fontWeight: 800, fontSize: '0.825rem' }} />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.95rem' }}>
                        Pongal
                      </Typography>
                      <Chip label="Rs 5" size="small" sx={{ backgroundColor: '#E8F5E9', color: '#2E7D32', fontWeight: 800, fontSize: '0.825rem' }} />
                    </Box>
                  </Stack>
                </Box>

                <Divider sx={{ borderStyle: 'dashed', borderColor: 'rgba(61, 24, 86, 0.1)' }} />

                {/* Lunch */}
                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 800,
                      color: '#C0298F',
                      fontSize: '1.05rem',
                      mb: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <FastfoodIcon sx={{ color: '#ED018F', fontSize: 20 }} />
                    Lunch
                  </Typography>
                  <Stack spacing={1.2} sx={{ pl: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.95rem' }}>
                        Sambar Rice
                      </Typography>
                      <Chip label="Rs 5" size="small" sx={{ backgroundColor: '#E8F5E9', color: '#2E7D32', fontWeight: 800, fontSize: '0.825rem' }} />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.95rem' }}>
                        Lemon Rice
                      </Typography>
                      <Chip label="Rs 5" size="small" sx={{ backgroundColor: '#E8F5E9', color: '#2E7D32', fontWeight: 800, fontSize: '0.825rem' }} />
                    </Box>
                  </Stack>
                </Box>

                <Divider sx={{ borderStyle: 'dashed', borderColor: 'rgba(61, 24, 86, 0.1)' }} />

                {/* Dinner */}
                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 800,
                      color: '#C0298F',
                      fontSize: '1.05rem',
                      mb: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <NightsStayIcon sx={{ color: '#5E35B1', fontSize: 20 }} />
                    Dinner
                  </Typography>
                  <Stack spacing={1.2} sx={{ pl: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.95rem' }}>
                        2 Chapathi (Parupu Dal)
                      </Typography>
                      <Chip label="Rs 3" size="small" sx={{ backgroundColor: '#E8F5E9', color: '#2E7D32', fontWeight: 800, fontSize: '0.825rem' }} />
                    </Box>
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Right Side: CONSTRUCTION UNDER PROCESS Card */}
          <Card
            elevation={0}
            sx={{
              borderRadius: '24px',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(192, 41, 143, 0.2)',
              boxShadow: '0 8px 24px rgba(61, 24, 86, 0.04)',
              p: { xs: 3, sm: 4 },
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.35s ease',
              '&:hover': {
                boxShadow: '0 16px 36px rgba(61, 24, 86, 0.1)',
                borderColor: '#ED018F',
              },
            }}
          >
            <CardContent sx={{ p: 0, '&:last-child': { pb: 0 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
              {/* Header Title */}
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontWeight: 800,
                    color: '#ED018F',
                    fontSize: { xs: '1.5rem', sm: '1.9rem', md: '2.1rem' },
                    lineHeight: 1.2,
                    mb: 0.8,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1.2,
                  }}
                >
                  <EngineeringIcon sx={{ fontSize: { xs: '1.8rem', sm: '2.2rem' }, color: '#ED018F' }} />
                  CONSTRUCTION UNDER PROCESS
                </Typography>

                <Chip
                  label="Infrastructure Enhancement Projects"
                  sx={{
                    backgroundColor: '#FDF0F7',
                    color: '#ED018F',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: '20px',
                    border: '1px solid rgba(237, 1, 143, 0.25)',
                  }}
                />
              </Box>

              <Divider sx={{ mb: 3.5, borderColor: 'rgba(192, 41, 143, 0.15)' }} />

              {/* Construction Projects Bullet Items - 2 Side-by-Side Boxes */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 2,
                  flexGrow: 1,
                }}
              >
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: '16px',
                    backgroundColor: '#FAFAFC',
                    border: '1.5px solid rgba(192, 41, 143, 0.2)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1.5,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: '0.9rem', sm: '0.98rem' },
                      color: '#1F2A44',
                      lineHeight: 1.45,
                    }}
                  >
                    Repair and Renovation of Civil and Electrical Works in the Old Building
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: '16px',
                    backgroundColor: '#FAFAFC',
                    border: '1.5px solid rgba(192, 41, 143, 0.2)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1.5,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: '0.9rem', sm: '0.98rem' },
                      color: '#1F2A44',
                      lineHeight: 1.45,
                    }}
                  >
                    Vada Chennai Valarchi Thittam – Block A and Block B
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default PublicAwareness;
