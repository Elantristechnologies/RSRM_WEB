import React, { useState, useEffect, useRef } from 'react';
import { Box, Container, Typography } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import GroupsIcon from '@mui/icons-material/Groups';
import SchoolIcon from '@mui/icons-material/School';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';

// Smooth Animated Counter triggered when the container is scrolled into view
const AnimatedCounter = ({ target, suffix = '+', isParentVisible = false }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isParentVisible) return;

    const end = Number(target) || 0;
    if (end === 0) return;

    const duration = 1800; // 1.8 seconds smooth animation
    const startTime = performance.now();
    let animationFrameId;

    const updateCount = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      // Smooth ease-out cubic curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(end * easeProgress);

      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isParentVisible, target]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
};

// =================================================================================
// HOSPITAL STATISTICS METRICS ARRAY (src/components/StatsBar.jsx):
// Edit numbers (target), symbols (suffix), and metric titles (label) below
// to update the counter statistics displayed at the bottom of the hero banner.
// =================================================================================
const statData = [
  {
    target: 120,
    suffix: '+',
    label: 'Beds Strength',
    icon: <HotelIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />,
    bg: '#FDE8F3',
    color: '#C0298F',
  },
  {
    target: 350,
    suffix: '+',
    label: 'Daily Census',
    icon: <GroupsIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />,
    bg: '#F0E5F7',
    color: '#3D1856',
  },
  {
    target: 20,
    suffix: '',
    label: 'PG Seats',
    icon: <SchoolIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />,
    bg: '#E3F2FD',
    color: '#1976D2',
  },
  {
    target: 35,
    suffix: '+',
    label: 'Faculty Members',
    icon: <PeopleAltIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />,
    bg: '#E0F2F1',
    color: '#00897B',
  },
  {
    target: 250,
    suffix: '+',
    label: 'Publications',
    icon: <MenuBookIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />,
    bg: '#FFF3E0',
    color: '#E65100',
  },
  {
    target: 60,
    suffix: '+',
    label: 'Years of Excellence',
    icon: <MilitaryTechIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />,
    bg: '#FFEBEE',
    color: '#D32F2F',
  },
];

const StatsBar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef(null);

  // Scroll-triggered observer on the StatsBar container
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Fire animation once when scrolled into view
        }
      },
      { threshold: 0.15 } // Trigger when 15% visible in viewport
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, position: 'relative', zIndex: 10, width: '100%' }}>
      {/* Outer Floating White Shadowed Card */}
      <Box
        ref={barRef}
        sx={{
          backgroundColor: '#FFFFFF', // Clean White background
          borderRadius: { xs: '14px', md: '18px' }, // Reduced border radius for sleek clean corners
          boxShadow: '0 16px 40px rgba(61, 24, 86, 0.08)', // Floating card shadow
          px: { xs: 2, sm: 3, md: 4 }, // Horizontal padding inside card
          py: { xs: 2, md: 2.5 }, // Vertical padding inside card
          border: '1px solid rgba(61, 24, 86, 0.06)', // Faint border line
          mt: 0,
          mb: { xs: 1, md: 2 }, // Bottom margin
          width: '100%',
        }}
      >
        {/* CSS Grid: Exactly 2 columns on Mobile (xs: repeat(2, 1fr)), 3 on Tablet, 6 on Desktop */}
        <Box
          sx={{
            display: 'grid', // Grid layout
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)', // Mobile la 2 columns (2 stats per row)
              sm: 'repeat(3, 1fr)', // Tablet la 3 columns
              md: 'repeat(6, 1fr)', // Desktop la 6 columns side-by-side
            },
            gap: { xs: 2, sm: 2, md: 0 }, // Gap between items
            alignItems: 'center', // Center align grid items
            justifyContent: 'center',
            maxWidth: 1180,
            mx: 'auto',
          }}
        >
          {statData.map((stat, index) => (
            <Box
              key={stat.label}
              sx={{
                borderRight: {
                  xs: 'none',
                  md: index < statData.length - 1 ? '1px solid rgba(61, 24, 86, 0.12)' : 'none', // Vertical divider line between stats (desktop)
                },
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'flex-start', sm: 'center' },
                px: { xs: 1, sm: 1.5, md: 2 }, // Horizontal padding around stat item
                py: { xs: 1, md: 0.5 },
                width: '100%',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: { xs: 1, sm: 1.5 }, // Gap between icon circle and number text
                  width: '100%',
                }}
              >
                {/* Icon Circle */}
                <Box
                  sx={{
                    width: { xs: 38, sm: 44 }, // Icon circle width (38px mobile, 44px desktop)
                    height: { xs: 38, sm: 44 }, // Icon circle height
                    borderRadius: '50%', // Round circle shape
                    backgroundColor: stat.bg, // Dynamic icon background color
                    color: stat.color, // Dynamic icon color
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0, // Prevent icon from shrinking
                  }}
                >
                  {stat.icon}
                </Box>

                {/* Text & Scroll-Triggered Animated Counter */}
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: '"Times New Roman", Times, serif', // Serif counter number font
                      fontWeight: 800, // Extra bold counter numbers
                      fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.5rem' }, // Responsive number size
                      color: '#1F2A44', // Dark Navy color
                      lineHeight: 1.1,
                    }}
                  >
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      isParentVisible={isVisible}
                    />
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#5C5A66', // Grey label text color
                      fontSize: { xs: '0.625rem', sm: '0.725rem' }, // Label text size
                      fontWeight: 500, // Medium font weight
                      lineHeight: 1.2,
                      display: 'block',
                      whiteSpace: 'nowrap', // Prevent label line break
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default StatsBar;
