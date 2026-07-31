import { useState, useEffect } from 'react';
import { Box, Container, Grid, Typography, Stack } from '@mui/material';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import Groups2OutlinedIcon from '@mui/icons-material/Groups2Outlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';

const stats = [
  { icon: PeopleAltOutlinedIcon, target: 32, label: 'Faculty Members' },
  { icon: SchoolOutlinedIcon, target: 45, label: 'PG Students' },
  { icon: Groups2OutlinedIcon, target: 120, label: 'UG Students' },
  { icon: MenuBookOutlinedIcon, target: 250, label: 'Publications' },
  { icon: ScienceOutlinedIcon, target: 18, label: 'Research Projects' },
  { icon: EmojiEventsOutlinedIcon, target: 60, label: 'Years of Excellence' },
];

function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out quad formula for smooth decelerating count
      const easeOutProgress = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(easeOutProgress * target));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [target, duration]);

  return <>{count}+</>;
}

export default function StatsBar() {
  return (
    <Box sx={{ py: { xs: 5, md: 8 }, bgcolor: '#F5F6F8' }}>
      <Container maxWidth={false} sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 8 } }}>
        <Box
          sx={{
            bgcolor: 'primary.main',
            borderRadius: 4,
            py: { xs: 4, md: 5.5 },
            px: { xs: 3, md: 4 },
            boxShadow: '0 12px 48px rgba(15,30,61,0.22)',
            width: '100%',
          }}
        >
          <Grid container spacing={{ xs: 4, sm: 3, md: 0 }} justifyContent="center" alignItems="center">
            {stats.map((stat, index) => {
              const IconComp = stat.icon;
              return (
                <Grid size={{ xs: 6, sm: 4, md: 2 }} key={stat.label}>
                  <Stack
                    alignItems="center"
                    justifyContent="center"
                    spacing={1.2}
                    sx={{
                      position: 'relative',
                      px: { md: 1 },
                      textAlign: 'center',
                    }}
                  >
                    {/* Gold Divider line between items on desktop */}
                    {index > 0 && (
                      <Box
                        sx={{
                          display: { xs: 'none', md: 'block' },
                          position: 'absolute',
                          left: 0,
                          top: '15%',
                          height: '70%',
                          width: '1px',
                          bgcolor: 'rgba(200,155,60,0.3)',
                        }}
                      />
                    )}

                    <IconComp
                      sx={{
                        fontSize: { xs: 32, md: 38 },
                        color: '#C89B3C',
                        mb: 0.5,
                      }}
                    />

                    {/* Animated Number */}
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 800,
                        fontSize: { xs: '1.6rem', sm: '1.8rem', md: '2.1rem' },
                        color: '#fff',
                        lineHeight: 1,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      <AnimatedCounter target={stat.target} />
                    </Typography>

                    {/* Label */}
                    <Typography
                      sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 500,
                        fontSize: { xs: '0.72rem', md: '0.82rem' },
                        color: 'rgba(255,255,255,0.75)',
                        textAlign: 'center',
                        lineHeight: 1.3,
                        px: 1,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Stack>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
