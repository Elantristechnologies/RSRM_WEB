// =================================================================================
// HOSPITAL DATA OVERVIEW PAGE (src/pages/HospitalDataPage.jsx)
// Pixel-perfect recreation of the "Women's Health - Key Metrics" dashboard poster.
// Includes standard website Page Hero Banner, 20 metric cards, 3 interactive charts 
// (Delivery Trends, Birth Outcome, Admission & Discharge), heartbeat dividers, 
// and bottom footer slogan.
// =================================================================================

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Select,
  MenuItem,
  FormControl,
  Button,
  Tooltip,
  SvgIcon,
} from '@mui/material';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';


// Background image for Hero Banner
const DATA_HERO_BG = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80';

// =================================================================================
// CUSTOM MEDICAL SVG ICONS (Matching reference poster aesthetics in magenta stroke/fill)
// =================================================================================

// Header Mother & Baby Illustration
const MotherBabyHeaderIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 100 100">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M50 15 C40 15 32 23 32 33 C32 45 42 55 50 68 C58 55 68 45 68 33 C68 23 60 15 50 15 Z"
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      d="M38 32 C38 26 43 21 50 21 C57 21 62 26 62 32 C62 40 56 46 50 52 C44 46 38 40 38 32 Z"
    />
    <circle cx="50" cy="35" r="5" fill="currentColor" />
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      d="M42 48 C42 43 45 40 50 40 C55 40 58 43 58 48 C58 55 50 62 50 62 C50 62 42 55 42 48 Z"
    />
  </SvgIcon>
);

// 1. Total Deliveries (Mother holding baby)
const MotherDeliveriesIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M12 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm-4.5 9a3.5 3.5 0 0 0-3.5 3.5c0 2.8 2.2 5.5 5.5 7.5 1.5.9 3.5.9 5 0 3.3-2 5.5-4.7 5.5-7.5A3.5 3.5 0 0 0 16.5 11c-1.5 0-2.8.9-3.4 2.1-.2.4-.6.6-1.1.6s-.9-.2-1.1-.6C10.3 11.9 9 11 7.5 11z"
    />
    <circle cx="16.5" cy="14.5" r="1.5" fill="#FFF0F6" />
  </SvgIcon>
);

// 2. Normal Deliveries (Swaddled newborn)
const SwaddledBabyIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <circle cx="12" cy="6" r="3.5" fill="currentColor" />
    <path
      fill="currentColor"
      d="M12 11c-3.3 0-6 2.7-6 6 0 2.8 2.7 5 6 5s6-2.2 6-5c0-3.3-2.7-6-6-6zm0 9c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"
    />
  </SvgIcon>
);

// 3. Caesarean (LSCS) (Surgical tray / operating table)
const CaesareanIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M4 17h16v2H4zm1-4h14v2H5zm3-8h8v2H8zm2-3h4v2h-4z"
    />
    <circle cx="9" cy="8" r="1.5" fill="currentColor" />
    <circle cx="15" cy="8" r="1.5" fill="currentColor" />
  </SvgIcon>
);

// 4. Forceps (Surgical forceps instrument)
const ForcepsIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M19.3 4.7a1.5 1.5 0 0 0-2.1 0l-4.2 4.2-4.2-4.2a1.5 1.5 0 0 0-2.1 2.1l4.2 4.2-4.2 4.2a1.5 1.5 0 1 0 2.1 2.1l4.2-4.2 4.2 4.2a1.5 1.5 0 0 0 2.1-2.1l-4.2-4.2 4.2-4.2a1.5 1.5 0 0 0 0-2.1z"
    />
  </SvgIcon>
);

// 5. Vacuum (Vacuum extractor cup)
const VacuumIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M17 4h-3V2h-4v2H7C5.3 4 4 5.3 4 7v3c0 1.7 1.3 3 3 3h3v9h4v-9h3c1.7 0 3-1.3 3-3V7c0-1.7-1.3-3-3-3zm1 6H6V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v3z"
    />
  </SvgIcon>
);

// 6. Breech (Baby breech position)
const BreechIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <circle cx="12" cy="17" r="3.5" fill="currentColor" />
    <path
      fill="currentColor"
      d="M12 2C8.7 2 6 4.7 6 8c0 2.8 2.7 5 6 5s6-2.2 6-5c0-3.3-2.7-6-6-6zm0 9c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"
    />
  </SvgIcon>
);

// 7. Sterilization (Surgical scissors / tubes cut)
const SterilizationIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M9.6 12L5 7.4A3 3 0 1 0 2.9 11L7.4 15.6 9.6 12zm4.8 0l2.2 3.6 4.5-4.6a3 3 0 1 0-2.1-3.6L14.4 12zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
    />
  </SvgIcon>
);

// 8 & 11 & 16 & 18. Uterus Icon (Reproductive Health)
const UterusIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M12 7c-2.8 0-5 2.2-5 5 0 2.5 1.8 4.6 4 5v3h2v-3c2.2-.4 4-2.5 4-5 0-2.8-2.2-5-5-5zm-7-3c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zm14 0c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3z"
    />
  </SvgIcon>
);

// 9. Live Births (Baby Footprints)
const FootprintsIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M9.5 11.5c-1.9 0-3.5 1.6-3.5 3.5 0 2.2 1.8 4 4 4s4-1.8 4-4c0-1.9-1.6-3.5-4.5-3.5zM7 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2.5-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-8 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm12-3.5c-1.9 0-3.5 1.6-3.5 3.5 0 1.9 1.6 3.5 3.5 3.5s3.5-1.6 3.5-3.5c0-2.9-2.6-3.5-3.5-3.5zm-3-4a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2.5-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"
    />
  </SvgIcon>
);

// 12 & 14 & 19. Hospital Bed with Plus
const HospitalBedIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M19 7h-8v8H3V5H1v15h2v-3h18v3h2v-9c0-2.2-1.8-4-4-4zm-1 6h-6V9h6c1.1 0 2 .9 2 2s-.9 2-2 2zM7 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
    />
  </SvgIcon>
);

// 13. Total Discharge (Door Exit Icon)
const DischargeDoorIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v3l-5-4 5-4v3h4v2z"
    />
  </SvgIcon>
);

// 15. Total OP (Outpatient Surgical Light)
const OutpatientIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
    />
  </SvgIcon>
);

// 17. Maternal Death (Pregnant Woman + Cross)
const MaternalDeathIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-1 8c-2.8 0-5 2.2-5 5v7h2v-6c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v6h2v-7c0-2.8-2.2-5-5-5zm6 0h-2v2h-2v2h2v2h2v-2h2v-2h-2z"
    />
  </SvgIcon>
);

// 20. Average Length of Stay (Calendar grid)
const CalendarDaysIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM7 11h4v4H7z"
    />
  </SvgIcon>
);

// Heart Pulse Wave SVG Line
const HeartPulseDivider = () => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 1.5,
      my: 1.5,
      color: '#BE185D',
    }}
  >
    <Box sx={{ width: 80, height: 2, background: 'linear-gradient(90deg, transparent, #F472B6)' }} />
    <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
      <path
        d="M0 12 H18 L22 4 L28 20 L34 8 L38 14 L42 12 H60"
        stroke="#BE185D"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 6 C28.5 4.5 26 4.5 24.5 6 C23 7.5 23 10 24.5 11.5 L30 17 L35.5 11.5 C37 10 37 7.5 35.5 6 C34 4.5 31.5 4.5 30 6 Z"
        fill="#BE185D"
      />
    </svg>
    <Box sx={{ width: 80, height: 2, background: 'linear-gradient(90deg, #F472B6, transparent)' }} />
  </Box>
);

// =================================================================================
// PERIODIC DATASETS (2024, 2023, 2022)
// =================================================================================
const annualMetrics = {
  '2024': {
    deliveriesTotal: '1,248',
    normalDeliveries: '812',
    caeseran: '436',
    forceps: '18',
    vaccum: '22',
    breech: '14',
    sterilization: '27',
    abortion: '37',
    liveBirths: '1,227',
    majorGynaec: '96',
    minorGynaec: '312',
    totalAdmission: '1,482',
    totalDischarge: '1,276',
    totalIpCensus: '206',
    totalOp: '642',
    mtp: '76',
    maternalDeath: '2',
    gynaecDeath: '1',
    bedOccupancy: '78%',
    avgLengthOfStay: '2.6 days',
    deliveryTrends: [
      { label: 'Total', count: 1248, countStr: '1,248' },
      { label: 'Normal', count: 812, countStr: '812' },
      { label: 'Caeseran\n(LSCS)', count: 436, countStr: '436' },
    ],
    birthOutcome: {
      liveBirths: 1227,
      liveBirthsPercent: 98.4,
      othersPercent: 1.6,
    },
    admissionDischarge: [
      { month: 'Jan', admission: 130, discharge: 110 },
      { month: 'Feb', admission: 260, discharge: 215 },
      { month: 'Mar', admission: 210, discharge: 170 },
      { month: 'Apr', admission: 310, discharge: 260 },
      { month: 'May', admission: 340, discharge: 295 },
      { month: 'Jun', admission: 260, discharge: 230 },
    ],
  },
  '2023': {
    deliveriesTotal: '13,920',
    normalDeliveries: '9,100',
    caeseran: '3,850',
    forceps: '290',
    vaccum: '190',
    breech: '250',
    sterilization: '510',
    abortion: '340',
    liveBirths: '13,500',
    majorGynaec: '680',
    minorGynaec: '1,390',
    totalAdmission: '16,500',
    totalDischarge: '15,800',
    totalIpCensus: '810',
    totalOp: '36,400',
    mtp: '450',
    maternalDeath: '15',
    gynaecDeath: '6',
    bedOccupancy: '71%',
    avgLengthOfStay: '2.9 days',
    deliveryTrends: [
      { label: 'Total', count: 13920, countStr: '13,920' },
      { label: 'Normal', count: 9100, countStr: '9,100' },
      { label: 'Caeseran\n(LSCS)', count: 3850, countStr: '3,850' },
    ],
    birthOutcome: {
      liveBirths: 13500,
      liveBirthsPercent: 97.0,
      othersPercent: 3.0,
    },
    admissionDischarge: [
      { month: 'Jan', admission: 240, discharge: 220 },
      { month: 'Feb', admission: 280, discharge: 260 },
      { month: 'Mar', admission: 250, discharge: 230 },
      { month: 'Apr', admission: 320, discharge: 300 },
      { month: 'May', admission: 350, discharge: 330 },
      { month: 'Jun', admission: 310, discharge: 290 },
    ],
  },
  '2022': {
    deliveriesTotal: '12,800',
    normalDeliveries: '8,450',
    caeseran: '3,520',
    forceps: '270',
    vaccum: '175',
    breech: '235',
    sterilization: '480',
    abortion: '310',
    liveBirths: '12,400',
    majorGynaec: '620',
    minorGynaec: '1,280',
    totalAdmission: '15,200',
    totalDischarge: '14,500',
    totalIpCensus: '780',
    totalOp: '33,800',
    mtp: '420',
    maternalDeath: '14',
    gynaecDeath: '5',
    bedOccupancy: '68%',
    avgLengthOfStay: '3.1 days',
    deliveryTrends: [
      { label: 'Total', count: 12800, countStr: '12,800' },
      { label: 'Normal', count: 8450, countStr: '8,450' },
      { label: 'Caeseran\n(LSCS)', count: 3520, countStr: '3,520' },
    ],
    birthOutcome: {
      liveBirths: 12400,
      liveBirthsPercent: 96.8,
      othersPercent: 3.2,
    },
    admissionDischarge: [
      { month: 'Jan', admission: 220, discharge: 200 },
      { month: 'Feb', admission: 260, discharge: 240 },
      { month: 'Mar', admission: 230, discharge: 210 },
      { month: 'Apr', admission: 290, discharge: 270 },
      { month: 'May', admission: 320, discharge: 300 },
      { month: 'Jun', admission: 280, discharge: 260 },
    ],
  },
};

const HospitalDataPage = () => {
  const [selectedYear, setSelectedYear] = useState('2024');
  const currentData = annualMetrics[selectedYear] || annualMetrics['2024'];


  // Metric cards definitions array matching exact order in provided image
  const metricCards = [
    { title: 'TOTAL DELIVERIES', value: currentData.deliveriesTotal, icon: MotherDeliveriesIcon },
    { title: 'NORMAL DELIVERIES', value: currentData.normalDeliveries, icon: SwaddledBabyIcon },
    { title: 'CAESERAN (LSCS)', value: currentData.caeseran, icon: CaesareanIcon },
    { title: 'FORCEPS', value: currentData.forceps, icon: ForcepsIcon },
    { title: 'VACCUM', value: currentData.vaccum, icon: VacuumIcon },
    { title: 'BREECH', value: currentData.breech, icon: BreechIcon },
    { title: 'STERILIZATION', value: currentData.sterilization, icon: SterilizationIcon },
    { title: 'ABORTION', value: currentData.abortion, icon: UterusIcon },
    { title: 'LIVE BIRTHS', value: currentData.liveBirths, icon: FootprintsIcon },
    { title: 'MAJOR GYNAEC SURGERY', value: currentData.majorGynaec, icon: UterusIcon },
    { title: 'MINOR GYNAEC SURGERY', value: currentData.minorGynaec, icon: UterusIcon },
    { title: 'TOTAL ADMISSION', value: currentData.totalAdmission, icon: HospitalBedIcon },
    { title: 'TOTAL DISCHARGE', value: currentData.totalDischarge, icon: DischargeDoorIcon },
    { title: 'TOTAL IP CENSUS', value: currentData.totalIpCensus, icon: HospitalBedIcon },
    { title: 'TOTAL OP', value: currentData.totalOp, icon: OutpatientIcon },
    { title: 'MTP', value: currentData.mtp, icon: UterusIcon },
    { title: 'MATERNAL DEATH', value: currentData.maternalDeath, icon: MaternalDeathIcon },
    { title: 'GYNAEC DEATH', value: currentData.gynaecDeath, icon: UterusIcon },
    { title: 'BED OCCUPANCY RATE', value: currentData.bedOccupancy, icon: HospitalBedIcon },
    { title: 'AVERAGE LENGTH OF STAY', value: currentData.avgLengthOfStay, icon: CalendarDaysIcon },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#FAFAFC',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Fixed Header Navigation */}
      <Navbar />

      {/* Main Content Area Spaced from Top Fixed Navbar */}
      <Box sx={{ pt: { xs: 7, md: 8 } }}>
        
        {/* =========================================================================
            STANDARD PAGE HERO HEADER BANNER (Matching Services, Research, News pages)
            ========================================================================= */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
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
              backgroundImage: `url(${DATA_HERO_BG})`,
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
              HOSPITAL DATA OVERVIEW
            </Typography>

            {/* Standard Breadcrumbs */}
            <Typography
              variant="body2"
              sx={{
                fontSize: { xs: '0.8rem', sm: '0.875rem' },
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
              <Box component="span" sx={{ color: '#FFFFFF', fontWeight: 800 }}>
                Hospital Data Overview
              </Box>
            </Typography>
          </Container>
        </Box>

        {/* Dashboard Content Container - Full Width */}
        <Container maxWidth={false} disableGutters sx={{ py: { xs: 3, md: 5 }, px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
          
          {/* Top Control Toolbar (Year Selector & Print/Export) */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              mb: 3,
              gap: 2,
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 800, color: '#881337', letterSpacing: '0.05em' }}>
              REPORT YEAR:
            </Typography>
            <FormControl size="small">
              <Select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                sx={{
                  borderRadius: '12px',
                  backgroundColor: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.875rem',
                  color: '#881337',
                  height: 38,
                  '.MuiOutlinedInput-notchedOutline': { borderColor: '#FBCFE8', borderWidth: '1.5px' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#BE185D' },
                }}
              >
                <MenuItem value="2024" sx={{ fontWeight: 700 }}>📅 Year 2024</MenuItem>
                <MenuItem value="2023" sx={{ fontWeight: 700 }}>📅 Year 2023</MenuItem>
                <MenuItem value="2022" sx={{ fontWeight: 700 }}>📅 Year 2022</MenuItem>
              </Select>
            </FormControl>

          </Box>

          {/* MAIN POSTER CONTAINER (Matching exact image layout & styling) */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: '24px',
              backgroundColor: '#FFFFFF',
              border: '2px solid #FBCFE8',
              boxShadow: '0 16px 40px rgba(136, 19, 55, 0.08)',
              p: { xs: 2.5, sm: 4, md: 5 },
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDFE 100%)',
            }}
          >

            {/* =========================================================================
                20 METRIC CARDS GRID (4 Columns x 5 Rows on Desktop)
                ========================================================================= */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'repeat(2, 1fr)',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(4, 1fr)',
                },
                gap: { xs: 2, sm: 2.5 },
                mb: 5,
              }}
            >
              {metricCards.map((card, idx) => {
                const IconComponent = card.icon;
                return (
                  <Paper
                    key={idx}
                    elevation={0}
                    sx={{
                      height: 145,
                      p: 2,
                      borderRadius: '18px',
                      backgroundColor: '#FFF2F7',
                      border: '1.5px solid #FBCFE8',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 10px 24px rgba(190, 24, 93, 0.12)',
                        borderColor: '#F472B6',
                      },
                    }}
                  >
                    {/* Icon */}
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#9D174D',
                      }}
                    >
                      <IconComponent sx={{ fontSize: 32 }} />
                    </Box>

                    {/* Metric Label */}
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        color: '#701A75',
                        fontSize: '0.725rem',
                        letterSpacing: '0.04em',
                        lineHeight: 1.15,
                        textTransform: 'uppercase',
                        px: 0.5,
                      }}
                    >
                      {card.title}
                    </Typography>

                    {/* Metric Value */}
                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: '"Inter", -apple-system, sans-serif',
                        fontWeight: 900,
                        color: '#BE185D',
                        fontSize: { xs: '1.5rem', sm: '1.75rem' },
                        lineHeight: 1,
                      }}
                    >
                      {card.value}
                    </Typography>
                  </Paper>
                );
              })}
            </Box>

            {/* =========================================================================
                BOTTOM 3 VISUALIZATION CHARTS (3 Columns)
                ========================================================================= */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                gap: 3,
                mb: 4,
              }}
            >
              {/* -----------------------------------------------------------------------
                  CHART 1: DELIVERY TRENDS (Bar Chart)
                  ----------------------------------------------------------------------- */}
              <Paper
                elevation={0}
                sx={{
                  borderRadius: '20px',
                  border: '1.5px solid #FBCFE8',
                  backgroundColor: '#FFFFFF',
                  p: 2.5,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Magenta Pill Title Badge */}
                <Box
                  sx={{
                    alignSelf: 'center',
                    backgroundColor: '#9D174D',
                    color: '#FFFFFF',
                    px: 3,
                    py: 0.75,
                    borderRadius: '50px',
                    fontWeight: 800,
                    fontSize: '0.875rem',
                    letterSpacing: '0.03em',
                    mb: 3,
                    boxShadow: '0 4px 12px rgba(157, 23, 77, 0.2)',
                  }}
                >
                  Delivery Trends
                </Box>

                {/* SVG Bar Chart */}
                <Box sx={{ width: '100%', height: 260, position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 300 240" preserveAspectRatio="none">
                    {/* Y-Axis Grid lines */}
                    {[0, 200, 400, 600, 800, 1000, 1200, 1400].map((val, i) => {
                      const y = 200 - (val / 1400) * 170;
                      return (
                        <g key={i}>
                          <line x1="45" y1={y} x2="285" y2={y} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                          <text x="38" y={y + 4} textAnchor="end" fill="#64748B" fontSize="10" fontWeight="700">
                            {val === 0 ? '0' : val.toLocaleString()}
                          </text>
                        </g>
                      );
                    })}

                    {/* Bars */}
                    {currentData.deliveryTrends.map((bar, idx) => {
                      const maxVal = 1400;
                      const height = (bar.count / maxVal) * 170;
                      const x = 70 + idx * 75;
                      const y = 200 - height;

                      return (
                        <g key={idx}>
                          {/* Value label on top of bar */}
                          <text x={x + 22} y={y - 8} textAnchor="middle" fill="#881337" fontSize="12" fontWeight="900">
                            {bar.countStr}
                          </text>

                          {/* Gradient Vertical Bar */}
                          <defs>
                            <linearGradient id={`barGrad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#EC4899" />
                              <stop offset="100%" stopColor="#BE185D" />
                            </linearGradient>
                          </defs>

                          <rect
                            x={x}
                            y={y}
                            width="44"
                            height={height}
                            rx="6"
                            fill={`url(#barGrad-${idx})`}
                          />

                          {/* X-Axis Labels */}
                          <text x={x + 22} y="222" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
                            {bar.label.split('\n')[0]}
                          </text>
                          {bar.label.split('\n')[1] && (
                            <text x={x + 22} y="235" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="600">
                              {bar.label.split('\n')[1]}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </Box>
              </Paper>

              {/* -----------------------------------------------------------------------
                  CHART 2: BIRTH OUTCOME (Donut Chart)
                  ----------------------------------------------------------------------- */}
              <Paper
                elevation={0}
                sx={{
                  borderRadius: '20px',
                  border: '1.5px solid #FBCFE8',
                  backgroundColor: '#FFFFFF',
                  p: 2.5,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {/* Magenta Pill Title Badge */}
                <Box
                  sx={{
                    backgroundColor: '#9D174D',
                    color: '#FFFFFF',
                    px: 3,
                    py: 0.75,
                    borderRadius: '50px',
                    fontWeight: 800,
                    fontSize: '0.875rem',
                    letterSpacing: '0.03em',
                    mb: 2,
                    boxShadow: '0 4px 12px rgba(157, 23, 77, 0.2)',
                  }}
                >
                  Birth Outcome
                </Box>

                {/* Donut Chart Canvas Container */}
                <Box sx={{ position: 'relative', width: 190, height: 190, my: 1 }}>
                  <svg width="190" height="190" viewBox="0 0 190 190">
                    {/* Background Ring (Others 1.6% slice in dark purple) */}
                    <circle
                      cx="95"
                      cy="95"
                      r="70"
                      fill="none"
                      stroke="#581C87"
                      strokeWidth="28"
                    />

                    {/* Main Arc (Live Births 98.4% in bright pink) */}
                    <circle
                      cx="95"
                      cy="95"
                      r="70"
                      fill="none"
                      stroke="#EC4899"
                      strokeWidth="28"
                      strokeDasharray={`${(currentData.birthOutcome.liveBirthsPercent / 100) * 440} 440`}
                      strokeDashoffset="110"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Center Text overlay inside donut */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 900,
                        color: '#1E293B',
                        fontSize: '1.6rem',
                        lineHeight: 1,
                      }}
                    >
                      {currentData.liveBirths}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 700,
                        color: '#64748B',
                        fontSize: '0.75rem',
                        mt: 0.5,
                      }}
                    >
                      Live Births
                    </Typography>
                  </Box>
                </Box>

                {/* Donut Legend below */}
                <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 0.75, width: '100%', px: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 14, height: 14, borderRadius: '4px', backgroundColor: '#EC4899' }} />
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#334155', fontSize: '0.8rem' }}>
                      Live Births – {currentData.birthOutcome.liveBirthsPercent}%
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 14, height: 14, borderRadius: '4px', backgroundColor: '#581C87' }} />
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#334155', fontSize: '0.8rem' }}>
                      Others – {currentData.birthOutcome.othersPercent}%
                    </Typography>
                  </Box>
                </Box>
              </Paper>

              {/* -----------------------------------------------------------------------
                  CHART 3: ADMISSION & DISCHARGE (Line Chart)
                  ----------------------------------------------------------------------- */}
              <Paper
                elevation={0}
                sx={{
                  borderRadius: '20px',
                  border: '1.5px solid #FBCFE8',
                  backgroundColor: '#FFFFFF',
                  p: 2.5,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Magenta Pill Title Badge */}
                <Box
                  sx={{
                    alignSelf: 'center',
                    backgroundColor: '#9D174D',
                    color: '#FFFFFF',
                    px: 3,
                    py: 0.75,
                    borderRadius: '50px',
                    fontWeight: 800,
                    fontSize: '0.875rem',
                    letterSpacing: '0.03em',
                    mb: 1.5,
                    boxShadow: '0 4px 12px rgba(157, 23, 77, 0.2)',
                  }}
                >
                  Admission & Discharge
                </Box>

                {/* Legend at Top of Line Chart */}
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#E11D48' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#334155', fontSize: '0.75rem' }}>
                      Admissions
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#6B21A8' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#334155', fontSize: '0.75rem' }}>
                      Discharges
                    </Typography>
                  </Box>
                </Box>

                {/* SVG Line Chart */}
                <Box sx={{ width: '100%', height: 230, position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 300 210" preserveAspectRatio="none">
                    {/* Y-Axis Grid lines */}
                    {[0, 100, 200, 300, 400, 500].map((val, i) => {
                      const y = 180 - (val / 500) * 150;
                      return (
                        <g key={i}>
                          <line x1="35" y1={y} x2="285" y2={y} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                          <text x="28" y={y + 4} textAnchor="end" fill="#64748B" fontSize="10" fontWeight="700">
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {/* Admissions Line (Pink) */}
                    {(() => {
                      const data = currentData.admissionDischarge;
                      const points = data
                        .map((d, i) => {
                          const x = 55 + i * 42;
                          const y = 180 - (d.admission / 500) * 150;
                          return `${x},${y}`;
                        })
                        .join(' ');

                      return (
                        <g>
                          <polyline fill="none" stroke="#E11D48" strokeWidth="2.5" points={points} />
                          {data.map((d, i) => {
                            const x = 55 + i * 42;
                            const y = 180 - (d.admission / 500) * 150;
                            return <circle key={i} cx={x} cy={y} r="4" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />;
                          })}
                        </g>
                      );
                    })()}

                    {/* Discharges Line (Purple) */}
                    {(() => {
                      const data = currentData.admissionDischarge;
                      const points = data
                        .map((d, i) => {
                          const x = 55 + i * 42;
                          const y = 180 - (d.discharge / 500) * 150;
                          return `${x},${y}`;
                        })
                        .join(' ');

                      return (
                        <g>
                          <polyline fill="none" stroke="#6B21A8" strokeWidth="2.5" points={points} />
                          {data.map((d, i) => {
                            const x = 55 + i * 42;
                            const y = 180 - (d.discharge / 500) * 150;
                            return <circle key={i} cx={x} cy={y} r="4" fill="#6B21A8" stroke="#FFFFFF" strokeWidth="2" />;
                          })}
                        </g>
                      );
                    })()}

                    {/* X-Axis Month Labels */}
                    {currentData.admissionDischarge.map((d, i) => {
                      const x = 55 + i * 42;
                      return (
                        <text key={i} x={x} y="198" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">
                          {d.month}
                        </text>
                      );
                    })}
                  </svg>
                </Box>
              </Paper>
            </Box>


          </Paper>
        </Container>
      </Box>

      {/* Main Website Footer */}
      <Footer />
    </Box>
  );
};

export default HospitalDataPage;
