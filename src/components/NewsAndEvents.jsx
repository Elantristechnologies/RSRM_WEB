import { Box, Grid, Typography, Stack } from '@mui/material';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

const news = [
  {
    image: '/images/news-workshop.png',
    date: '15 JUL 2026',
    title: 'Workshop on Minimal Access Surgery Conducted Successfully',
  },
  {
    image: '/images/highlight-faculty.png',
    date: '08 JUL 2026',
    title: 'Guest Lecture on High Risk Pregnancy Management',
  },
  {
    image: '/images/news-research.png',
    date: '01 JUL 2026',
    title: 'Department Research Team Published in International Journal',
  },
];

const events = [
  {
    day: '25',
    month: 'JUL',
    year: '2026',
    title: 'CME on Recent Advances in Gynaecological Endoscopy',
    venue: 'Auditorium, Govt RSRM Lying In Hospital',
  },
  {
    day: '10',
    month: 'AUG',
    year: '2026',
    title: 'Hands-on Workshop on Fetal Monitoring',
    venue: 'Skill Lab, Department of OBG',
  },
  {
    day: '22',
    month: 'AUG',
    year: '2026',
    title: 'World Breastfeeding Week Program',
    venue: 'Govt RSRM Lying In Hospital Campus',
  },
];

export default function NewsAndEvents() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff', width: '100%' }}>
      <Box sx={{ width: '100%', px: { xs: 2.5, sm: 4, md: 5, lg: 6 }, boxSizing: 'border-box' }}>
        <Grid container spacing={5}>
          {/* Latest News */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 3.5 }}
            >
              <Typography
                sx={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: '0.88rem', md: '0.98rem' },
                  color: 'primary.main',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Latest News
              </Typography>
              <Typography
                component="a"
                href="#"
                sx={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  color: 'secondary.main',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                View All
              </Typography>
            </Stack>

            <Grid container spacing={3}>
              {news.map((item) => (
                <Grid size={{ xs: 12, sm: 4 }} key={item.title}>
                  <Box
                    sx={{
                      cursor: 'pointer',
                      '&:hover .news-image': {
                        transform: 'scale(1.06)',
                      },
                    }}
                  >
                    {/* Image */}
                    <Box
                      sx={{
                        borderRadius: 3,
                        overflow: 'hidden',
                        mb: 1.8,
                        height: { xs: 200, sm: 200, md: 220 },
                        boxShadow: '0 4px 16px rgba(15,30,61,0.08)',
                      }}
                    >
                      <Box
                        className="news-image"
                        component="img"
                        src={item.image}
                        alt={item.title}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.4s ease',
                        }}
                      />
                    </Box>

                    {/* Date */}
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 700,
                        fontSize: '0.72rem',
                        color: '#C89B3C',
                        letterSpacing: '0.06em',
                        mb: 0.6,
                      }}
                    >
                      {item.date}
                    </Typography>

                    {/* Title */}
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 700,
                        fontSize: { xs: '0.88rem', md: '0.94rem' },
                        color: 'primary.main',
                        lineHeight: 1.4,
                        mb: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {item.title}
                    </Typography>

                    {/* Arrow */}
                    <NorthEastIcon
                      sx={{
                        fontSize: 18,
                        color: 'primary.main',
                        opacity: 0.5,
                      }}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Upcoming Events */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 3.5 }}
            >
              <Typography
                sx={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: '0.88rem', md: '0.98rem' },
                  color: 'primary.main',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Upcoming Events
              </Typography>
              <Typography
                component="a"
                href="#"
                sx={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  color: 'secondary.main',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                View All
              </Typography>
            </Stack>

            <Stack spacing={2.5}>
              {events.map((event) => (
                <Box
                  key={event.title}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2.5,
                    p: 2.5,
                    borderRadius: 3,
                    border: '1px solid #E8E9EC',
                    bgcolor: '#FAFBFD',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 10px rgba(15,30,61,0.03)',
                    '&:hover': {
                      borderColor: '#C89B3C',
                      bgcolor: '#fff',
                      boxShadow: '0 6px 20px rgba(200,155,60,0.12)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {/* Date Badge */}
                  <Box
                    sx={{
                      minWidth: 68,
                      bgcolor: 'primary.main',
                      borderRadius: 2,
                      p: 1.2,
                      textAlign: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 800,
                        fontSize: '1.4rem',
                        color: '#fff',
                        lineHeight: 1,
                      }}
                    >
                      {event.day}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        color: '#C89B3C',
                        letterSpacing: '0.08em',
                        lineHeight: 1.6,
                      }}
                    >
                      {event.month}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 500,
                        fontSize: '0.62rem',
                        color: 'rgba(255,255,255,0.65)',
                        lineHeight: 1,
                      }}
                    >
                      {event.year}
                    </Typography>
                  </Box>

                  {/* Event Info */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 700,
                        fontSize: { xs: '0.88rem', md: '0.94rem' },
                        color: 'primary.main',
                        lineHeight: 1.35,
                        mb: 0.5,
                      }}
                    >
                      {event.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontSize: '0.78rem',
                        color: 'text.secondary',
                      }}
                    >
                      {event.venue}
                    </Typography>
                  </Box>

                  {/* Calendar Icon */}
                  <CalendarMonthOutlinedIcon
                    sx={{
                      fontSize: 22,
                      color: 'primary.main',
                      opacity: 0.35,
                      flexShrink: 0,
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
