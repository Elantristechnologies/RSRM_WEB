import { Box, Grid, Typography, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';

const highlights = [
  {
    icon: SchoolOutlinedIcon,
    label: 'ACADEMIC PROGRAMS',
    image: '/images/highlight-academics.png',
    description: 'MBBS, MS OBG, Fellowships and structured training programs.',
    link: 'EXPLORE PROGRAMS',
  },
  {
    icon: PersonOutlineOutlinedIcon,
    label: 'FACULTY HIGHLIGHTS',
    image: '/images/highlight-faculty.png',
    description: 'Experienced and dedicated faculty committed to excellence.',
    link: 'MEET OUR FACULTY',
  },
  {
    icon: MenuBookOutlinedIcon,
    label: 'RESEARCH & PUBLICATIONS',
    image: '/images/highlight-research.png',
    description: "Innovative research shaping the future of women's health.",
    link: 'VIEW PUBLICATIONS',
  },
  {
    icon: PhotoLibraryOutlinedIcon,
    label: 'PHOTO GALLERY',
    image: '/images/news-research.png',
    description: 'Moments from events, academics and departmental activities.',
    link: 'VIEW GALLERY',
  },
];

export default function HighlightGrid() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff', width: '100%' }}>
      <Box sx={{ width: '100%', px: { xs: 2.5, sm: 4, md: 5, lg: 6 }, boxSizing: 'border-box' }}>
        <Grid container spacing={4}>
          {highlights.map((item) => {
            const IconComp = item.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.label}>
                <Box
                  sx={{
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                    '&:hover .highlight-image': {
                      transform: 'scale(1.06)',
                    },
                  }}
                >
                  {/* Icon + Label */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.2}
                    sx={{ mb: 2 }}
                  >
                    <IconComp
                      sx={{
                        fontSize: 26,
                        color: '#C89B3C',
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 800,
                        fontSize: { xs: '0.78rem', md: '0.84rem' },
                        color: 'primary.main',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Stack>

                  {/* Image */}
                  <Box
                    sx={{
                      borderRadius: 3.5,
                      overflow: 'hidden',
                      mb: 2,
                      height: { xs: 220, sm: 210, md: 220, lg: 240 },
                      boxShadow: '0 6px 20px rgba(15,30,61,0.09)',
                    }}
                  >
                    <Box
                      className="highlight-image"
                      component="img"
                      src={item.image}
                      alt={item.label}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease',
                      }}
                    />
                  </Box>

                  {/* Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.88rem', md: '0.92rem' },
                      color: 'text.secondary',
                      lineHeight: 1.6,
                      mb: 2,
                    }}
                  >
                    {item.description}
                  </Typography>

                  {/* Link */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.8}
                    sx={{
                      '&:hover': { '& *': { color: '#D4A64A' } },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        color: '#C89B3C',
                        letterSpacing: '0.08em',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {item.link}
                    </Typography>
                    <ArrowForwardIcon
                      sx={{
                        fontSize: 16,
                        color: '#C89B3C',
                        transition: 'color 0.2s ease',
                      }}
                    />
                  </Stack>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
}
