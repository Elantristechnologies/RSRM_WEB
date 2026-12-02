// =================================================================================
// SUPERINTENDENT LIST PAGE (src/pages/SuperintendentListPage.jsx)
// Theme: Deep Royal Purple (#3D1856) & Vibrant Pink (#ED018F / #C0298F)
// Complete Historical List of Superintendents (1951 to Present)
// Exact match to official document: SNO | NAME | FROM | TO
// =================================================================================
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  InputAdornment,
  Chip,
  Stack,
  Card,
  CardContent,
  Avatar,
  IconButton,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import VerifiedIcon from '@mui/icons-material/Verified';
import EventNoteIcon from '@mui/icons-material/EventNote';
import GroupsIcon from '@mui/icons-material/Groups';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Background image for Hero Header (matching HistoryPage & ServicesPage)
const HERO_BG = 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1600&q=80';

// Current Superintendent Image
import currentSuperintendentImg from '../assets/PROFESSORS/DR. SHANTHI K., MD.,(OG).,DNB(O&G).,DCH., SUPERINTENDENT.jpg';

// Complete List of Hospital Superintendents (1951 to Present) verbatim from official Word document
const superintendentsData = [
  { sno: 1,  name: 'Dr. P. Madhavan, M.D..DGO.,', from: '25.01.1951', to: '11.01.1952' },
  { sno: 2,  name: 'Dr. (Tmt) S. Abraham, M.D..DGO.,', from: '12.01.1952', to: '11.06.1952' },
  { sno: 3,  name: 'Dr. Madhavan, M.D..DGO.,', from: '12.06.1952', to: '28.08.1954' },
  { sno: 4,  name: 'Dr. (Tmt) S. Abraham M.D..DGO.,', from: '29.08.1954', to: '30.12.1954' },
  { sno: 5,  name: 'Dr. M. K.K. Menon, B.A.M.D..DGO.,F.R.C.O.G', from: '31.12.1954', to: '03.01.1957' },
  { sno: 6,  name: 'Dr. O. Francis, M.D..DGO.,F.I.C.S,', from: '04.01.1957', to: '20.06.1960' },
  { sno: 7,  name: 'Dr. N.J.C. Robella, MBBS., MRCOG., FICS.,', from: '21.06.1960', to: '05.10.1964' },
  { sno: 8,  name: 'Dr. N. Rajasekharan, M.D..DGO.,', from: '06.10.1964', to: '11.12.1967' },
  { sno: 9,  name: 'Dr. O. Francis, M.D..DGO.,F.I.C.S,', from: '11.12.1967', to: '07.01.1970' },
  { sno: 10, name: 'Dr. A. K. Joseph, M.D.,', from: '08.01.1970', to: '31.07.1976' },
  { sno: 11, name: 'Dr. (Tmt). Colleen Srinivasan, MS., DGO.,', from: '01.08.1976', to: '05.12.1984' },
  { sno: 12, name: 'Dr. (Tmt). Ramani Sivaraman, MS., DGO.,', from: '05.04.1985', to: '24.05.1986' },
  { sno: 13, name: 'Dr. (Tmt). Shiela Rajarathnam, M.D..DGO.,', from: '12.06.1986', to: '31.05.1987' },
  { sno: 14, name: 'Dr. (Tmt). Mohanambal, M.D..DGO.,', from: '11.09.1987', to: '31.03.1988' },
  { sno: 15, name: 'Dr. (Tmt). N. Rajeswari, MD., DGO.,', from: '11.04.1988', to: '02.10.1988' },
  { sno: 16, name: 'Dr. (Tmt). S. Premila, MD., DGO.,M.N.A.M.S', from: '20.11.1988', to: '20.06.1989' },
  { sno: 17, name: 'Dr. P.N. Kanthamani, MD., DGO.,', from: '23.06.1989', to: '07.09.1990' },
  { sno: 18, name: 'Dr. (Tmt). S. Premila, MD., DGO.,M.N.A.M.S', from: '15.11.1990', to: '12.11.1991' },
  { sno: 19, name: 'Dr. (Tmt). C.M. Vimala, MD., DGO.,', from: '07.01.1992', to: '31.07.1992' },
  { sno: 20, name: 'Dr. (Tmt). T.S. Mathurambal, MD., DGO.,D.C.H.,', from: '31.08.1992', to: '01.06.1993' },
  { sno: 21, name: 'Dr. (Tmt). N. Vijayalakshmi, MD., DGO.,', from: '04.09.1993', to: '31.08.1994' },
  { sno: 22, name: 'Dr. A. Shanmugapriya, MD., DGO.,', from: '19.10.1994', to: '21.10.1995' },
  { sno: 23, name: 'Dr. (Tmt). A. Senthamil Selvi, MD., DGO.,', from: '14.04.1996', to: '30.04.1997' },
  { sno: 24, name: 'Dr. (Tmt). Gajalakshmi Subramaniam, MD., DGO.,', from: '14.08.1997', to: '17.04.1999' },
  { sno: 25, name: 'Dr. (Tmt). R. Lakshmi, MD., DGO.,F.I.C.O.G.,', from: '14.05.1999', to: '31.07.1999' },
  { sno: 26, name: 'Dr. (Tmt). Dharani Srinivas, MD.,DGO., M.A.M.S.,', from: '18.08.1999', to: '31.10.2000' },
  { sno: 27, name: 'Dr. R. Thirupurasundari, MD.,DGO.,', from: '14.12.2000', to: '30.06.2003' },
  { sno: 28, name: 'Dr. Sulochana, MD.,DGO., i/c', from: '01.07.2003', to: '17.10.2003' },
  { sno: 29, name: 'Dr. Lakshmi Devi, MD., DGO.,', from: '18.10.2003', to: '31.01.2004' },
  { sno: 30, name: 'Dr. Kathijabee, MD., DGO.,', from: '01.10.2004', to: '25.02.2005' },
  { sno: 31, name: 'Dr. S. Devambigai, MD., DGO.,', from: '22.04.2005', to: '28.02.2005' },
  { sno: 32, name: 'Dr. Cynthia Alexander, MD., DGO.,', from: '24.03.2006', to: '11.12.2006' },
  { sno: 33, name: 'Dr. Kalavalli, MD., DGO.,', from: '22.06.2007', to: '31.10.2007' },
  { sno: 34, name: 'Dr. D. Senthamil Selvi, MD., DGO.,', from: '10.01.2008', to: '31.10.2008' },
  { sno: 35, name: 'Dr. M. Mohanambal, MD., DGO.,', from: '23.05.2008', to: '31.07.2009' },
  { sno: 36, name: 'Dr. Shanthi Dinakaran, MD., DGO.,', from: '16.01.2010', to: '31.05.2011' },
  { sno: 37, name: 'Dr. N. Hephzibah Kirubamani, MD., DGO., Ph.D., i/c', from: '01.06.2011', to: '05.01.2012' },
  { sno: 38, name: 'Dr. P. Meenalochani, MD., DGO.,', from: '06.01.2012', to: '31.07.2012' },
  { sno: 39, name: 'Dr. V. Kalaivani, MD., DGO.,', from: '01.08.2012', to: '31.07.2015' },
  { sno: 40, name: 'Dr. P. Vasanthmani, MD., DGO., i/c', from: '01.08.2015', to: '24.11.2015' },
  { sno: 41, name: 'Dr. K. Kalaivani, MD., DGO.,DNB., i/c', from: '25.11.2015', to: '14.07.2016' },
  { sno: 42, name: 'Dr. K. Kalaivani, MD., DGO.,', from: '15.07.2016', to: '3.11.2020' },
  { sno: 43, name: 'Dr. G. Kuppulakshmi, MD., DGO., i/c', from: '04.11.2020', to: '07.03.2021' },
  { sno: 44, name: 'Dr. R. Vengadeswari, MD., DGO., i/c', from: '08.03.2021', to: '31.10.2021' },
  { sno: 45, name: 'Dr. V. Rajalakshmi, MD., DGO., i/c', from: '01.11.2021', to: '15.11.2022' },
  { sno: 46, name: 'Dr. Shanthi K, MD(O&G)., DNB(O&G), DCH, i/c', from: '15.11.2022', to: '03.01.2023' },
  { sno: 47, name: 'Dr. Shanthi K, MD(O&G)., DNB(O&G), DCH', from: '04.01.2023', to: 'Till Date', isCurrent: true },
];

const SuperintendentListPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter superintendents based on search term
  const filteredList = useMemo(() => {
    if (!searchTerm.trim()) return superintendentsData;
    const term = searchTerm.toLowerCase();
    return superintendentsData.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.from.includes(term) ||
        item.to.toLowerCase().includes(term) ||
        item.sno.toString().includes(term)
    );
  }, [searchTerm]);

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
      {/* Top Fixed Header Navigation */}
      <Navbar />

      {/* Main Container Spaced below Fixed Navbar */}
      <Box sx={{ pt: { xs: 7, md: 8 } }}>
        {/* Page Hero Header Banner */}
        <Box
          sx={{
            position: 'relative',
            py: { xs: 2.2, md: 2.8 },
            px: { xs: 2.5, sm: 4, md: 6 },
            background: 'linear-gradient(135deg, rgba(162, 50, 126, 0.92) 0%, rgba(188, 44, 140, 0.88) 100%)',
            color: '#1F2A44',
            textAlign: 'center',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(162, 50, 126, 0.2)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${HERO_BG})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.25,
              mixBlendMode: 'luminosity',
              pointerEvents: 'none',
            },
          }}
        >
          <Container maxWidth={false} disableGutters sx={{ position: 'relative', zIndex: 2, px: { xs: 2.5, sm: 4, md: 6, lg: 7 } }}>
            <Typography
              variant="h1"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 900,
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.4rem' },
                lineHeight: 1.15,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                mb: 0.3,
                color: '#1F2A44',
                textShadow: '0 1px 2px rgba(255,255,255,0.2)',
              }}
            >
              HOSPITAL SUPERINTENDENTS LIST
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '0.85rem', sm: '0.98rem' },
                color: '#3D1856',
                fontWeight: 700,
                letterSpacing: '0.02em',
                mb: 1.2,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              Govt RSRM Lying-in Hospital, Royapuram, Chennai-13 &bull; Chronicle of Leadership (1951 – Present)
            </Typography>

            {/* Breadcrumb Navigation */}
            <Typography
              sx={{
                fontSize: '0.78rem',
                fontFamily: '"Inter", sans-serif',
                fontWeight: 700,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
              }}
            >
              <Link to="/" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                Home
              </Link>
              <Box component="span" sx={{ opacity: 0.85 }}>›</Box>
              <Link to="/history" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                History
              </Link>
              <Box component="span" sx={{ opacity: 0.85 }}>›</Box>
              <Box component="span" sx={{ color: '#FFFFFF', fontWeight: 800 }}>
                Superintendent List
              </Box>
            </Typography>
          </Container>
        </Box>

        {/* ── FULL WIDTH BODY CONTAINER ── */}
        <Container
          maxWidth={false}
          disableGutters
          sx={{
            px: { xs: 2.5, sm: 4, md: 6, lg: 7 },
            width: '100%',
            py: { xs: 3.5, md: 5 },
          }}
        >
          {/* ══════════════════════════════════════════════════════════════════
              FEATURE CARD: CURRENT SUPERINTENDENT
              ══════════════════════════════════════════════════════════════════ */}
          <Card
            elevation={0}
            sx={{
              mb: 4,
              borderRadius: '16px',
              border: '2px solid rgba(237, 1, 143, 0.35)',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 8px 30px rgba(61, 24, 86, 0.08)',
              overflow: 'hidden',
              position: 'relative',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FDF7FA 100%)',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: 'linear-gradient(90deg, #ED018F 0%, #3D1856 100%)',
              }}
            />
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: { xs: 'center', md: 'flex-start' },
                  gap: { xs: 2.5, md: 3.5 },
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                {/* Doctor Avatar */}
                <Avatar
                  src={currentSuperintendentImg}
                  alt="Dr. Shanthi K"
                  sx={{
                    width: { xs: 110, sm: 130, md: 140 },
                    height: { xs: 110, sm: 130, md: 140 },
                    borderRadius: '16px',
                    border: '3px solid #ED018F',
                    boxShadow: '0 8px 20px rgba(237, 1, 143, 0.25)',
                    objectFit: 'cover',
                  }}
                />

                <Box sx={{ flex: 1 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    justifyContent={{ xs: 'center', md: 'flex-start' }}
                    sx={{ mb: 1, flexWrap: 'wrap', gap: 1 }}
                  >
                    <Chip
                      icon={<VerifiedIcon sx={{ fontSize: '1rem !important', color: '#FFFFFF !important' }} />}
                      label="CURRENT SUPERINTENDENT"
                      size="small"
                      sx={{
                        backgroundColor: '#ED018F',
                        color: '#FFFFFF',
                        fontWeight: 800,
                        fontSize: '0.72rem',
                        letterSpacing: '0.08em',
                        fontFamily: '"Inter", sans-serif',
                        px: 1,
                        py: 0.5,
                      }}
                    />
                    <Chip
                      icon={<EventNoteIcon sx={{ fontSize: '0.95rem !important' }} />}
                      label="04.01.2023 — Till Date"
                      size="small"
                      sx={{
                        backgroundColor: '#3D1856',
                        color: '#FFFFFF',
                        fontWeight: 700,
                        fontSize: '0.72rem',
                        fontFamily: '"Inter", sans-serif',
                      }}
                    />
                  </Stack>

                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"Times New Roman", Times, serif',
                      fontWeight: 800,
                      fontSize: { xs: '1.45rem', sm: '1.85rem' },
                      color: '#1F2A44',
                      mb: 0.5,
                    }}
                  >
                    Dr. Shanthi K
                  </Typography>

                  <Typography
                    sx={{
                      color: '#ED018F',
                      fontWeight: 700,
                      fontSize: { xs: '0.92rem', sm: '1.02rem' },
                      fontFamily: '"Inter", sans-serif',
                      mb: 1.5,
                    }}
                  >
                    MD(O&G)., DNB(O&G), DCH
                  </Typography>

                  <Typography
                    sx={{
                      color: '#475569',
                      fontSize: { xs: '0.88rem', sm: '0.94rem' },
                      lineHeight: 1.7,
                      fontFamily: '"Inter", sans-serif',
                      maxWidth: 850,
                    }}
                  >
                    Serving as the Head of Institute and Superintendent of Govt RSRM Lying-in Hospital. Leading hospital administration, infrastructure expansion (including the 810-bed CEMONC facility), and clinical maternal care excellence, upholding over 146 years of historic service to women and newborns.
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* ══════════════════════════════════════════════════════════════════
              CONTROLS BAR: SEARCH & STATS
              ══════════════════════════════════════════════════════════════════ */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.5 },
              mb: 3,
              borderRadius: '14px',
              backgroundColor: '#FAFAFC',
              border: '1.5px solid rgba(61, 24, 86, 0.08)',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'stretch', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  backgroundColor: '#FDF0F7',
                  color: '#ED018F',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <GroupsIcon />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: '"Times New Roman", Times, serif',
                    fontWeight: 800,
                    fontSize: '1.15rem',
                    color: '#1F2A44',
                    lineHeight: 1.2,
                  }}
                >
                  Chronological Roll of Honor
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.78rem',
                    color: '#64748B',
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  Showing {filteredList.length} of {superintendentsData.length} Superintendents (1951 – Present)
                </Typography>
              </Box>
            </Box>

            {/* Search Input */}
            <TextField
              size="small"
              placeholder="Search by Doctor Name, Degree or Year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{
                width: { xs: '100%', sm: 340, md: 380 },
                backgroundColor: '#FFFFFF',
                borderRadius: '10px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                  '&.Mui-focused fieldset': {
                    borderColor: '#ED018F',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#ED018F', fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: searchTerm && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearchTerm('')}>
                      <ClearIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Paper>

          {/* ══════════════════════════════════════════════════════════════════
              HISTORICAL SUPERINTENDENTS TABLE: SNO | NAME | FROM | TO
              Exact match to official Word document images
              ══════════════════════════════════════════════════════════════════ */}
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: '16px',
              border: '1.5px solid rgba(61, 24, 86, 0.12)',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(61, 24, 86, 0.05)',
            }}
          >
            <Table sx={{ minWidth: 640 }}>
              <TableHead>
                <TableRow
                  sx={{
                    background: 'linear-gradient(135deg, #3D1856 0%, #2A0F3D 100%)',
                  }}
                >
                  <TableCell
                    sx={{
                      color: '#FFFFFF',
                      fontWeight: 800,
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.82rem',
                      letterSpacing: '0.08em',
                      py: 2,
                      width: '90px',
                      textAlign: 'center',
                    }}
                  >
                    SNO
                  </TableCell>
                  <TableCell
                    sx={{
                      color: '#FFFFFF',
                      fontWeight: 800,
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.82rem',
                      letterSpacing: '0.08em',
                      py: 2,
                    }}
                  >
                    NAME
                  </TableCell>
                  <TableCell
                    sx={{
                      color: '#FFFFFF',
                      fontWeight: 800,
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.82rem',
                      letterSpacing: '0.08em',
                      py: 2,
                      width: '180px',
                    }}
                  >
                    FROM
                  </TableCell>
                  <TableCell
                    sx={{
                      color: '#FFFFFF',
                      fontWeight: 800,
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.82rem',
                      letterSpacing: '0.08em',
                      py: 2,
                      width: '180px',
                    }}
                  >
                    TO
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredList.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} sx={{ py: 6, textAlign: 'center' }}>
                      <Typography sx={{ color: '#64748B', fontWeight: 600, fontSize: '0.95rem' }}>
                        No superintendent found matching "{searchTerm}".
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredList.map((item, idx) => {
                    const isEven = idx % 2 === 0;
                    return (
                      <TableRow
                        key={item.sno}
                        sx={{
                          backgroundColor: item.isCurrent
                            ? '#FFF4FA'
                            : isEven
                            ? '#FFFFFF'
                            : '#FAFAFC',
                          borderLeft: item.isCurrent
                            ? '4px solid #ED018F'
                            : '4px solid transparent',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            backgroundColor: '#FDF0F7',
                            transform: 'scale(1.002)',
                          },
                        }}
                      >
                        {/* SNO */}
                        <TableCell
                          sx={{
                            textAlign: 'center',
                            py: 1.8,
                            fontWeight: 800,
                            fontFamily: '"Inter", sans-serif',
                            fontSize: '0.88rem',
                            color: item.isCurrent ? '#ED018F' : '#3D1856',
                          }}
                        >
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: '8px',
                              backgroundColor: item.isCurrent
                                ? '#ED018F'
                                : 'rgba(61, 24, 86, 0.08)',
                              color: item.isCurrent ? '#FFFFFF' : '#3D1856',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 800,
                              fontSize: '0.82rem',
                            }}
                          >
                            {item.sno}
                          </Box>
                        </TableCell>

                        {/* NAME */}
                        <TableCell sx={{ py: 1.8 }}>
                          <Typography
                            sx={{
                              fontFamily: '"Times New Roman", Times, serif',
                              fontWeight: 700,
                              fontSize: '1.02rem',
                              color: item.isCurrent ? '#ED018F' : '#1F2A44',
                              lineHeight: 1.35,
                            }}
                          >
                            {item.name}
                          </Typography>
                        </TableCell>

                        {/* FROM */}
                        <TableCell
                          sx={{
                            py: 1.8,
                            fontFamily: '"Inter", sans-serif',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            color: '#1F2A44',
                          }}
                        >
                          {item.from}
                        </TableCell>

                        {/* TO */}
                        <TableCell
                          sx={{
                            py: 1.8,
                            fontFamily: '"Inter", sans-serif',
                            fontWeight: item.isCurrent ? 800 : 600,
                            fontSize: '0.9rem',
                            color: item.isCurrent ? '#ED018F' : '#1F2A44',
                          }}
                        >
                          {item.to}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </TableContainer>

        </Container>
      </Box>

      {/* Website Footer */}
      <Footer />
    </Box>
  );
};

export default SuperintendentListPage;
