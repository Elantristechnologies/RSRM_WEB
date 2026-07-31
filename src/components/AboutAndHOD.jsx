import { Box, Container, Grid, Typography, Button, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

export default function AboutAndHOD() {
  return (
    <Box
      sx={{
        bgcolor: '#F5F6F8',
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 8 } }}>
        <Grid container spacing={4} alignItems="stretch">
          {/* Left Card — About Our Department (50% Width) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                bgcolor: '#fff',
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(15,30,61,0.07)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Grid container sx={{ flexGrow: 1 }}>
                {/* Image */}
                <Grid size={{ xs: 12, sm: 5 }}>
                  <Box
                    sx={{
                      height: { xs: 260, sm: '100%' },
                      minHeight: { sm: 380, md: 420 },
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      component="img"
                      src="/images/doctor-patient.png"
                      alt="Doctor examining pregnant patient"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </Box>
                </Grid>
                {/* Text */}
                <Grid size={{ xs: 12, sm: 7 }}>
                  <Box
                    sx={{
                      p: { xs: 3.5, sm: 4, md: 4.5 },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      height: '100%',
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 700,
                        fontSize: '0.72rem',
                        color: '#C89B3C',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        mb: 1.5,
                      }}
                    >
                      About Our Department
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"Playfair Display", serif',
                        fontSize: { xs: '1.6rem', sm: '1.85rem', md: '2.1rem' },
                        fontWeight: 700,
                        color: 'primary.main',
                        mb: 2,
                        lineHeight: 1.2,
                      }}
                    >
                      Excellence in
                      <br />
                      Women's Health
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: { xs: '0.88rem', md: '0.92rem' },
                        color: 'text.secondary',
                        lineHeight: 1.7,
                        mb: 2,
                      }}
                    >
                      The Department of Obstetrics & Gynaecology is dedicated to
                      providing outstanding clinical care, quality education and
                      advancing research in the field of women's health.
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: { xs: '0.88rem', md: '0.92rem' },
                        color: 'text.secondary',
                        lineHeight: 1.7,
                        mb: 3.5,
                      }}
                    >
                      Our experienced faculty and state-of-the-art facilities
                      ensure the best outcomes for our patients and students.
                    </Typography>
                    <Box>
                      <Button
                        variant="outlined"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: '15px !important' }} />}
                        sx={{
                          color: '#C89B3C',
                          borderColor: '#C89B3C',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          px: 3.5,
                          py: 1.1,
                          borderRadius: 30,
                          letterSpacing: '0.08em',
                          '&:hover': {
                            bgcolor: 'rgba(200,155,60,0.08)',
                            borderColor: '#D4A64A',
                            transform: 'translateY(-1px)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        Read More
                      </Button>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Right Card — Message from HOD (50% Width) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                bgcolor: '#EDF0F5',
                borderRadius: 4,
                overflow: 'hidden',
                height: '100%',
                p: { xs: 3.5, sm: 4, md: 4.5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Label */}
              <Typography
                sx={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  color: '#5C6470',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  mb: 2.5,
                }}
              >
                Message from the HOD
              </Typography>

              <Grid container spacing={3} alignItems="center" sx={{ flexGrow: 1 }}>
                <Grid size={{ xs: 12, sm: 6.5 }}>
                  {/* Quote Icon */}
                  <FormatQuoteIcon
                    sx={{
                      fontSize: 52,
                      color: '#C89B3C',
                      transform: 'scaleX(-1)',
                      mb: 1,
                    }}
                  />

                  {/* Quote Text */}
                  <Typography
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontSize: { xs: '1rem', md: '1.12rem' },
                      color: 'primary.main',
                      fontStyle: 'italic',
                      lineHeight: 1.7,
                      mb: 3,
                    }}
                  >
                    "Our mission is to empower women through academic excellence,
                    compassionate care and innovative research. Together, we
                    shape a healthier tomorrow."
                  </Typography>

                  {/* Signature */}
                  <Box
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontSize: '1.4rem',
                      fontStyle: 'italic',
                      color: 'primary.main',
                      mb: 1,
                      opacity: 0.7,
                    }}
                  >
                    Paranh
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      color: 'primary.main',
                    }}
                  >
                    Dr. (Name)
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.8rem',
                      color: 'text.secondary',
                      lineHeight: 1.5,
                    }}
                  >
                    Professor & Head
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.8rem',
                      color: 'text.secondary',
                    }}
                  >
                    Department of OBG
                  </Typography>
                </Grid>

                {/* HOD Photo */}
                <Grid size={{ xs: 12, sm: 5.5 }}>
                  <Box
                    sx={{
                      width: '100%',
                      height: { xs: 280, sm: '100%' },
                      minHeight: { sm: 320, md: 360 },
                      borderRadius: 3,
                      overflow: 'hidden',
                      boxShadow: '0 4px 16px rgba(15,30,61,0.1)',
                    }}
                  >
                    <Box
                      component="img"
                      src="/images/hod-portrait.png"
                      alt="Head of Department"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'top center',
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
