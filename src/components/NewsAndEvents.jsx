// =================================================================================
// NEWS & ANNOUNCEMENTS / GOVT SCHEMES SECTION (src/components/NewsAndEvents.jsx):
// Displays government maternal healthcare schemes and announcements.
// =================================================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

const govtSchemes = [
  {
    code: 'JSY',
    fullTitle: 'JSY (Janani Suraksha Yojana)',
    desc: 'Provides financial assistance to encourage institutional deliveries and reduce maternal and neonatal mortality.',
  },
  {
    code: 'JSSK',
    fullTitle: 'JSSK (Janani Shishu Suraksha Karyakram)',
    desc: 'Free entitlements for pregnant women and sick newborns including drugs, diagnostics, diet, and emergency transport.',
  },
  {
    code: 'PMSMA',
    fullTitle: 'PMSMA (Pradhan Mantri Surakshit Matritva Abhiyan)',
    desc: 'Provides pregnant women free, quality antenatal check-ups and specialist care on the 9th of every month.',
  },
  {
    code: 'SUMAN',
    fullTitle: 'SUMAN (Surakshit Matritva Aashwasan)',
    desc: 'Assures zero-cost, dignified, respectful, and high-quality healthcare for mothers and newborns.',
  },
  {
    code: 'LaQshya',
    fullTitle: 'LaQshya (Labour Room Quality Improvement Initiative)',
    desc: 'A program designed to upgrade public health care facilities to ensure pregnant women receive respectful and high-quality care during delivery and in the immediate postpartum period.',
    certification: 'Eligible healthcare facilities are assessed and recognized under the LaQshya quality certification framework based on defined quality standards.',
  },
];

const NewsAndEvents = () => {
  const navigate = useNavigate();

  return (
    <Box
      id="news"
      sx={{
        py: { xs: 6, md: 9 },
        backgroundColor: '#FAFAFC',
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        {/* Main Section Header Title */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 800,
              color: '#ED018F',
              fontSize: { xs: '1.6rem', sm: '2.2rem', md: '2.5rem' },
              lineHeight: 1.2,
              mb: 1,
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.5,
            }}
          >
            <AccountBalanceIcon sx={{ fontSize: { xs: '1.8rem', sm: '2.4rem' }, color: '#ED018F' }} />
            GOVERNMENT SCHEME
          </Typography>
        </Box>

        {/* 2-Column Grid with Vibrant Magenta (#C0298F) Accent styling for contrasting cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 2, sm: 2.5, md: 3 },
            width: '100%',
          }}
        >
          {govtSchemes.map((scheme, index) => (
            <Card
              key={index}
              elevation={0}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '18px',
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(192, 41, 143, 0.25)',
                boxShadow: '0 6px 20px rgba(61, 24, 86, 0.04)',
                p: { xs: 2, sm: 2.3 },
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 28px rgba(61, 24, 86, 0.1)',
                  borderColor: '#C0298F',
                },
              }}
            >
              <CardContent sx={{ p: 0, '&:last-child': { pb: 0 }, display: 'flex', gap: 1.2, alignItems: 'flex-start' }}>
                <Box component="span" sx={{ color: '#C0298F', fontSize: '1.3rem', lineHeight: 1.2, flexShrink: 0, mt: '1px' }}>•</Box>

                <Box sx={{ flex: 1 }}>
                  {/* Scheme Title in Black (#1F2A44) */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontSize: { xs: '0.95rem', sm: '1.025rem' },
                      color: '#1F2A44',
                      mb: 0.6,
                      lineHeight: 1.3,
                    }}
                  >
                    {scheme.fullTitle}
                  </Typography>

                  {/* Scheme Description (Indented under Title) */}
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.8rem', sm: '0.85rem' },
                      color: '#4A4856',
                      lineHeight: 1.5,
                    }}
                  >
                    {scheme.desc}
                  </Typography>

                  {scheme.certification && (
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: { xs: '0.8rem', sm: '0.85rem' },
                        color: '#4A4856',
                        lineHeight: 1.5,
                        mt: 1.2,
                      }}
                    >
                      <Box component="span" sx={{ fontWeight: 700, color: '#1F2A44' }}>
                        Certification:
                      </Box>{' '}
                      {scheme.certification}
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Button to navigate to Dedicated News & Construction Page */}
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button
            variant="contained"
            onClick={() => {
              navigate('/news-events');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            sx={{
              backgroundColor: '#ED018F',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.85rem',
              py: 1.2,
              px: 3.5,
              borderRadius: '10px',
              boxShadow: '0 6px 20px rgba(237, 1, 143, 0.35)',
              '&:hover': {
                backgroundColor: '#C0298F',
              },
            }}
          >
            VIEW CONSTRUCTION & NEWS UPDATES →
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default NewsAndEvents;
