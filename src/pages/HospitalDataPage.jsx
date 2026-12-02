// =================================================================================
// HOSPITAL DATA OVERVIEW PAGE (src/pages/HospitalDataPage.jsx)
// Theme: Deep Royal Purple (#3D1856) & Vibrant Pink (#ED018F / #BE185D)
// Complete Official Hospital Statistics: 2016 to 2026 (Till August)
// Includes 2026 Monthly Drill-Down Dropdown (Jan to Aug)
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
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    SvgIcon,
} from '@mui/material';

// Unique Material UI Icons for each block
import GroupsIcon from '@mui/icons-material/Groups';
import HotelIcon from '@mui/icons-material/Hotel';
import PregnantWomanIcon from '@mui/icons-material/PregnantWoman';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import BiotechIcon from '@mui/icons-material/Biotech';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import HealingIcon from '@mui/icons-material/Healing';
import FemaleIcon from '@mui/icons-material/Female';
import HeartBrokenIcon from '@mui/icons-material/HeartBroken';
import NightlightRoundIcon from '@mui/icons-material/NightlightRound';
import SpeedIcon from '@mui/icons-material/Speed';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import AnalyticsIcon from '@mui/icons-material/Analytics';

import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import TableChartIcon from '@mui/icons-material/TableChart';
import BarChartIcon from '@mui/icons-material/BarChart';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Background image for Hero Banner
const DATA_HERO_BG = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80';

// =================================================================================
// SPECIALIZED OBSTETRIC SVG ICONS (Forceps, Vacuum, Breech)
// =================================================================================
const ForcepsIcon = (props) => (
    <SvgIcon {...props} viewBox="0 0 24 24">
        <path fill="currentColor" d="M19.3 4.7a1.5 1.5 0 0 0-2.1 0l-4.2 4.2-4.2-4.2a1.5 1.5 0 0 0-2.1 2.1l4.2 4.2-4.2 4.2a1.5 1.5 0 0 0 2.1-2.1l-4.2-4.2 4.2-4.2a1.5 1.5 0 0 0 0-2.1z" />
    </SvgIcon>
);

const VacuumIcon = (props) => (
    <SvgIcon {...props} viewBox="0 0 24 24">
        <path fill="currentColor" d="M17 4h-3V2h-4v2H7C5.3 4 4 5.3 4 7v3c0 1.7 1.3 3 3 3h3v9h4v-9h3c1.7 0 3-1.3 3-3V7c0-1.7-1.3-3-3-3zm1 6H6V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v3z" />
    </SvgIcon>
);

const BreechIcon = (props) => (
    <SvgIcon {...props} viewBox="0 0 24 24">
        <circle cx="12" cy="17" r="3.5" fill="currentColor" />
        <path fill="currentColor" d="M12 2C8.7 2 6 4.7 6 8c0 2.8 2.7 5 6 5s6-2.2 6-5c0-3.3-2.7-6-6-6zm0 9c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z" />
    </SvgIcon>
);

// =================================================================================
// 2026 MONTHLY DATASET (Exact from user sheet image 2)
// =================================================================================
const monthly2026Data = {
    all: {
        periodLabel: 'Year 2026 (Till August)',
        isPartial: true,
        outpatients: 74539,
        admissions: 16674,
        totalDeliveries: 5188,
        liveBirths: 5186,
        normalDeliveries: 2626,
        lscs: 2428,
        forceps: 72,
        vaccum: 52,
        breech: 10,
        lapSterilization: 188,
        totalSterilization: 1120,
        majorOperations: 4382,
        minorOperations: 13188,
        majorGynaec: 895,
        maternalDeath: 4,
        neonatalDeath: 52,
        bor: '68%',
        mmr: 32,
        pmr: 12,
    },
    jan: {
        periodLabel: 'January 2026',
        isPartial: false,
        outpatients: 8400,
        admissions: 1665,
        totalDeliveries: 525,
        liveBirths: 515,
        normalDeliveries: 217,
        lscs: 294,
        forceps: 4,
        vaccum: 4,
        breech: 6,
        lapSterilization: 14,
        totalSterilization: 85,
        majorOperations: 451,
        minorOperations: 882,
        majorGynaec: 72,
        maternalDeath: 0,
        neonatalDeath: 5,
        bor: '67.61%',
        mmr: '0',
        pmr: '9.71',
    },
    feb: {
        periodLabel: 'February 2026',
        isPartial: false,
        outpatients: 8676,
        admissions: 1845,
        totalDeliveries: 544,
        liveBirths: 550,
        normalDeliveries: 243,
        lscs: 296,
        forceps: 2,
        vaccum: 0,
        breech: 3,
        lapSterilization: 20,
        totalSterilization: 126,
        majorOperations: 395,
        minorOperations: 1326,
        majorGynaec: 95,
        maternalDeath: 1,
        neonatalDeath: 5,
        bor: '95.55%',
        mmr: '181.82',
        pmr: '16.25',
    },
    mar: {
        periodLabel: 'March 2026',
        isPartial: false,
        outpatients: 9528,
        admissions: 2091,
        totalDeliveries: 631,
        liveBirths: 631,
        normalDeliveries: 319,
        lscs: 292,
        forceps: 14,
        vaccum: 0,
        breech: 6,
        lapSterilization: 24,
        totalSterilization: 166,
        majorOperations: 568,
        minorOperations: 1253,
        majorGynaec: 109,
        maternalDeath: 0,
        neonatalDeath: 8,
        bor: '89.75%',
        mmr: '0',
        pmr: '20.44',
    },
    apr: {
        periodLabel: 'April 2026',
        isPartial: false,
        outpatients: 9222,
        admissions: 2184,
        totalDeliveries: 669,
        liveBirths: 665,
        normalDeliveries: 323,
        lscs: 329,
        forceps: 13,
        vaccum: 0,
        breech: 4,
        lapSterilization: 36,
        totalSterilization: 167,
        majorOperations: 649,
        minorOperations: 1852,
        majorGynaec: 152,
        maternalDeath: 1,
        neonatalDeath: 2,
        bor: '94.14%',
        mmr: '150.38',
        pmr: '16.32',
    },
    may: {
        periodLabel: 'May 2026',
        isPartial: false,
        outpatients: 9593,
        admissions: 2315,
        totalDeliveries: 761,
        liveBirths: 755,
        normalDeliveries: 424,
        lscs: 316,
        forceps: 11,
        vaccum: 0,
        breech: 10,
        lapSterilization: 36,
        totalSterilization: 168,
        majorOperations: 652,
        minorOperations: 2569,
        majorGynaec: 159,
        maternalDeath: 1,
        neonatalDeath: 15,
        bor: '62.62%',
        mmr: '132.45',
        pmr: '31.41',
    },
    jun: {
        periodLabel: 'June 2026',
        isPartial: false,
        outpatients: 9984,
        admissions: 2172,
        totalDeliveries: 669,
        liveBirths: 673,
        normalDeliveries: 361,
        lscs: 293,
        forceps: 9,
        vaccum: 1,
        breech: 5,
        lapSterilization: 16,
        totalSterilization: 122,
        majorOperations: 526,
        minorOperations: 1898,
        majorGynaec: 102,
        maternalDeath: 0,
        neonatalDeath: 8,
        bor: '59.19%',
        mmr: '0',
        pmr: '17.73',
    },
    jul: {
        periodLabel: 'July 2026',
        isPartial: false,
        outpatients: 10295,
        admissions: 2167,
        totalDeliveries: 667,
        liveBirths: 674,
        normalDeliveries: 353,
        lscs: 291,
        forceps: 13,
        vaccum: 4,
        breech: 6,
        lapSterilization: 14,
        totalSterilization: 133,
        majorOperations: 530,
        minorOperations: 1758,
        majorGynaec: 100,
        maternalDeath: 0,
        neonatalDeath: 4,
        bor: '55.18%',
        mmr: '0',
        pmr: '5.93',
    },
    aug: {
        periodLabel: 'August 2026',
        isPartial: false,
        outpatients: 8841,
        admissions: 2235,
        totalDeliveries: 722,
        liveBirths: 723,
        normalDeliveries: 386,
        lscs: 317,
        forceps: 6,
        vaccum: 1,
        breech: 12,
        lapSterilization: 28,
        totalSterilization: 153,
        majorOperations: 611,
        minorOperations: 1650,
        majorGynaec: 106,
        maternalDeath: 1,
        neonatalDeath: 5,
        bor: '56.1%',
        mmr: '138.31',
        pmr: '19.13',
    },
};

// =================================================================================
// ANNUAL DATASET: 2016 TO 2025 (Exact from user document image 1)
// =================================================================================
const annualStats = {
    '2025': {
        periodLabel: 'Year 2025',
        outpatients: 125061,
        admissions: 27559,
        totalDeliveries: 9144,
        liveBirths: 9114,
        normalDeliveries: 4217,
        lscs: 5653,
        forceps: 120,
        vaccum: 60,
        breech: 4,
        lapSterilization: 378,
        totalSterilization: 2253,
        majorOperations: 7834,
        minorOperations: 14884,
        majorGynaec: 1143,
        maternalDeath: 3,
        neonatalDeath: 81,
        bor: '96%',
        mmr: 29,
        pmr: 11,
    },
    '2024': {
        periodLabel: 'Year 2024',
        outpatients: 114060,
        admissions: 30072,
        totalDeliveries: 10296,
        liveBirths: 10285,
        normalDeliveries: 4829,
        lscs: 5198,
        forceps: 113,
        vaccum: 138,
        breech: 18,
        lapSterilization: 362,
        totalSterilization: 2675,
        majorOperations: 7950,
        minorOperations: 5548,
        majorGynaec: 1209,
        maternalDeath: 4,
        neonatalDeath: 77,
        bor: '95%',
        mmr: 38,
        pmr: 12,
    },
    '2023': {
        periodLabel: 'Year 2023',
        outpatients: 107379,
        admissions: 31933,
        totalDeliveries: 11317,
        liveBirths: 11294,
        normalDeliveries: 5539,
        lscs: 5341,
        forceps: 199,
        vaccum: 230,
        breech: 8,
        lapSterilization: 309,
        totalSterilization: 2513,
        majorOperations: 7588,
        minorOperations: 559,
        majorGynaec: 831,
        maternalDeath: 5,
        neonatalDeath: 86,
        bor: '104%',
        mmr: 43,
        pmr: 12,
    },
    '2022': {
        periodLabel: 'Year 2022',
        outpatients: 89562,
        admissions: 32304,
        totalDeliveries: 11928,
        liveBirths: 11912,
        normalDeliveries: 6052,
        lscs: 5388,
        forceps: 232,
        vaccum: 234,
        breech: 22,
        lapSterilization: 288,
        totalSterilization: 2616,
        majorOperations: 7684,
        minorOperations: 731,
        majorGynaec: 850,
        maternalDeath: 8,
        neonatalDeath: 104,
        bor: '95%',
        mmr: 66,
        pmr: 19,
    },
    '2021': {
        periodLabel: 'Year 2021',
        outpatients: 66239,
        admissions: 28760,
        totalDeliveries: 11464,
        liveBirths: 11409,
        normalDeliveries: 5369,
        lscs: 5591,
        forceps: 284,
        vaccum: 194,
        breech: 26,
        lapSterilization: 142,
        totalSterilization: 2075,
        majorOperations: 7398,
        minorOperations: 734,
        majorGynaec: 656,
        maternalDeath: 11,
        neonatalDeath: 87,
        bor: '84%',
        mmr: 94,
        pmr: 22,
    },
    '2020': {
        periodLabel: 'Year 2020',
        outpatients: 51280,
        admissions: 29001,
        totalDeliveries: 11721,
        liveBirths: 11554,
        normalDeliveries: 6223,
        lscs: 4957,
        forceps: 237,
        vaccum: 251,
        breech: 53,
        lapSterilization: 24,
        totalSterilization: 2403,
        majorOperations: 6066,
        minorOperations: 721,
        majorGynaec: 235,
        maternalDeath: 13,
        neonatalDeath: 94,
        bor: '89%',
        mmr: 109,
        pmr: 30,
    },
    '2019': {
        periodLabel: 'Year 2019',
        outpatients: 82761,
        admissions: 30232,
        totalDeliveries: 11132,
        liveBirths: 11037,
        normalDeliveries: 6365,
        lscs: 4088,
        forceps: 199,
        vaccum: 394,
        breech: 86,
        lapSterilization: 194,
        totalSterilization: 3073,
        majorOperations: 6552,
        minorOperations: 1045,
        majorGynaec: 645,
        maternalDeath: 7,
        neonatalDeath: 145,
        bor: '114%',
        mmr: 62,
        pmr: 27,
    },
    '2018': {
        periodLabel: 'Year 2018',
        outpatients: 81341,
        admissions: 28013,
        totalDeliveries: 10406,
        liveBirths: 10291,
        normalDeliveries: 5106,
        lscs: 4831,
        forceps: 203,
        vaccum: 223,
        breech: 43,
        lapSterilization: 230,
        totalSterilization: 3199,
        majorOperations: 7130,
        minorOperations: 600,
        majorGynaec: 575,
        maternalDeath: 3,
        neonatalDeath: 136,
        bor: '112%',
        mmr: 28,
        pmr: 30,
    },
    '2017': {
        periodLabel: 'Year 2017',
        outpatients: 86607,
        admissions: 28822,
        totalDeliveries: 11005,
        liveBirths: 10930,
        normalDeliveries: 5057,
        lscs: 5494,
        forceps: 165,
        vaccum: 232,
        breech: 57,
        lapSterilization: 168,
        totalSterilization: 2806,
        majorOperations: 7625,
        minorOperations: 391,
        majorGynaec: 789,
        maternalDeath: 8,
        neonatalDeath: 137,
        bor: '111%',
        mmr: 71,
        pmr: 30,
    },
    '2016': {
        periodLabel: 'Year 2016',
        outpatients: 85097,
        admissions: 28974,
        totalDeliveries: 11185,
        liveBirths: 11086,
        normalDeliveries: 4886,
        lscs: 5992,
        forceps: 203,
        vaccum: 42,
        breech: 62,
        lapSterilization: 62,
        totalSterilization: 2252,
        majorOperations: 7702,
        minorOperations: 468,
        majorGynaec: 610,
        maternalDeath: 7,
        neonatalDeath: 162,
        bor: '110%',
        mmr: 62,
        pmr: 27,
    },
};

const yearsList = ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016'];

const monthsList = [
    { key: 'all', label: 'All Months (Jan–Aug 2026)' },
    { key: 'jan', label: 'January 2026' },
    { key: 'feb', label: 'February 2026' },
    { key: 'mar', label: 'March 2026' },
    { key: 'apr', label: 'April 2026' },
    { key: 'may', label: 'May 2026' },
    { key: 'jun', label: 'June 2026' },
    { key: 'jul', label: 'July 2026' },
    { key: 'aug', label: 'August 2026' },
];

const HospitalDataPage = () => {
    const [selectedYear, setSelectedYear] = useState('2026');
    const [selectedMonth, setSelectedMonth] = useState('all');
    const [tableMode, setTableMode] = useState('annual'); // 'annual' | 'monthly2026'

    // Determine currently displayed data
    let data;
    if (selectedYear === '2026') {
        data = monthly2026Data[selectedMonth] || monthly2026Data.all;
    } else {
        data = annualStats[selectedYear] || annualStats['2025'];
    }

    // 19 Metric cards with unique icons
    const metricCards = [
        { title: 'TOTAL OUTPATIENTS', value: data.outpatients.toLocaleString(), icon: GroupsIcon },
        { title: 'INPATIENTS ADMISSIONS', value: data.admissions.toLocaleString(), icon: HotelIcon },
        { title: 'TOTAL DELIVERIES', value: data.totalDeliveries.toLocaleString(), icon: PregnantWomanIcon },
        { title: 'TOTAL LIVE BIRTHS', value: data.liveBirths.toLocaleString(), icon: ChildCareIcon },
        { title: 'NORMAL DELIVERIES', value: data.normalDeliveries.toLocaleString(), icon: FavoriteIcon },
        { title: 'LSCS (CAESAREAN)', value: data.lscs.toLocaleString(), icon: LocalHospitalIcon },
        { title: 'FORCEPS DELIVERIES', value: data.forceps.toLocaleString(), icon: ForcepsIcon },
        { title: 'VACCUM EXTRACTION', value: data.vaccum.toLocaleString(), icon: VacuumIcon },
        { title: 'BREECH DELIVERIES', value: data.breech.toLocaleString(), icon: BreechIcon },
        { title: 'LAPAROSCOPIC STERILIZATION', value: data.lapSterilization.toLocaleString(), icon: BiotechIcon },
        { title: 'TOTAL STERILIZATION', value: data.totalSterilization.toLocaleString(), icon: HealthAndSafetyIcon },
        { title: 'TOTAL MAJOR OPERATIONS', value: data.majorOperations.toLocaleString(), icon: MedicalServicesIcon },
        { title: 'TOTAL MINOR OPERATIONS', value: data.minorOperations.toLocaleString(), icon: HealingIcon },
        { title: 'MAJ. GYNAECOLOGY', value: data.majorGynaec.toLocaleString(), icon: FemaleIcon },
        { title: 'MATERNAL DEATH', value: data.maternalDeath.toString(), icon: HeartBrokenIcon },
        // Last 4 Cards (To be center-aligned in Row 4)
        { title: 'NEONATAL DEATH', value: data.neonatalDeath.toString(), icon: NightlightRoundIcon },
        { title: 'BED OCCUPANCY RATE (BOR)', value: data.bor, icon: SpeedIcon },
        { title: 'MATERNAL MORTALITY (MMR)', value: data.mmr.toString(), icon: TrendingDownIcon },
        { title: 'PERINATAL MORTALITY (PMR)', value: data.pmr.toString(), icon: AnalyticsIcon },
    ];

    const normalPct = ((data.normalDeliveries / data.totalDeliveries) * 100).toFixed(1);
    const lscsPct = ((data.lscs / data.totalDeliveries) * 100).toFixed(1);

    // Card Renderer Helper
    const renderCard = (card, idx) => {
        const IconComponent = card.icon;
        return (
            <Paper
                key={idx}
                elevation={0}
                sx={{
                    p: 2,
                    height: 138,
                    borderRadius: '14px',
                    backgroundColor: '#FAFAFC',
                    border: '1px solid rgba(61, 24, 86, 0.08)',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box',
                    transition: 'all 0.22s ease',
                    '&:hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 8px 20px rgba(237, 1, 143, 0.12)',
                        borderColor: '#ED018F',
                        backgroundColor: '#FDF0F7',
                    },
                }}
            >
                <Box sx={{ color: '#3D1856', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconComponent sx={{ fontSize: 28 }} />
                </Box>

                <Typography
                    variant="caption"
                    sx={{
                        fontWeight: 800,
                        color: '#1F2A44',
                        fontSize: '0.72rem',
                        letterSpacing: '0.02em',
                        lineHeight: 1.2,
                        textTransform: 'uppercase',
                        px: 0.5,
                    }}
                >
                    {card.title}
                </Typography>

                <Typography
                    variant="h4"
                    sx={{
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 900,
                        color: '#ED018F',
                        fontSize: { xs: '1.35rem', sm: '1.5rem' },
                        lineHeight: 1,
                    }}
                >
                    {card.value}
                </Typography>
            </Paper>
        );
    };

    return (
        <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
            {/* Top Fixed Header Navigation */}
            <Navbar />

            {/* Main Content Area Spaced from Fixed Navbar */}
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

                        {/* Breadcrumbs */}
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

                {/* Dashboard Full Width Container */}
                <Container maxWidth={false} disableGutters sx={{ py: { xs: 3, md: 5 }, px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>

                    {/* Top Control Toolbar with Year Dropdown & 2026 Monthly Dropdown */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            alignItems: { xs: 'flex-start', md: 'center' },
                            justifyContent: 'space-between',
                            mb: 3,
                            gap: 2,
                        }}
                    >
                        {/* Notice for 2026 */}
                        {selectedYear === '2026' ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Chip
                                    icon={<InfoOutlinedIcon sx={{ color: '#ED018F !important' }} />}
                                    label="STATISTICS RECORDED FROM JANUARY 2026 TILL AUGUST 2026"
                                    sx={{
                                        backgroundColor: '#FDF0F7',
                                        color: '#3D1856',
                                        fontWeight: 800,
                                        fontSize: '0.78rem',
                                        border: '1px solid rgba(237, 1, 143, 0.3)',
                                    }}
                                />
                            </Box>
                        ) : (
                            <Typography sx={{ color: '#5C5A66', fontSize: '0.88rem', fontWeight: 600 }}>
                                Annual Performance Statistics • Govt RSRM Lying-in Hospital
                            </Typography>
                        )}

                        {/* Dropdowns Row: Year Selector + Dynamic Month Selector */}
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, alignSelf: { xs: 'stretch', md: 'auto' } }}>
                            
                            {/* 1. Year Selector Dropdown */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography sx={{ fontWeight: 800, color: '#3D1856', fontSize: '0.85rem', letterSpacing: '0.04em' }}>
                                    YEAR:
                                </Typography>
                                <FormControl size="small" sx={{ minWidth: 160 }}>
                                    <Select
                                        value={selectedYear}
                                        onChange={(e) => {
                                            setSelectedYear(e.target.value);
                                            if (e.target.value !== '2026') setSelectedMonth('all');
                                        }}
                                        sx={{
                                            borderRadius: '10px',
                                            backgroundColor: '#FFFFFF',
                                            fontWeight: 800,
                                            fontSize: '0.88rem',
                                            color: '#3D1856',
                                            height: 38,
                                            '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(237, 1, 143, 0.4)', borderWidth: '1.5px' },
                                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#ED018F' },
                                        }}
                                    >
                                        {yearsList.map((yr) => (
                                            <MenuItem key={yr} value={yr} sx={{ fontWeight: 700 }}>
                                                📅 {yr === '2026' ? 'Year 2026 (Till Aug)' : `Year ${yr}`}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>

                            {/* 2. Monthly Dropdown (Only appears when 2026 is selected) */}
                            {selectedYear === '2026' && (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Typography sx={{ fontWeight: 800, color: '#ED018F', fontSize: '0.85rem', letterSpacing: '0.04em' }}>
                                        MONTH:
                                    </Typography>
                                    <FormControl size="small" sx={{ minWidth: 190 }}>
                                        <Select
                                            value={selectedMonth}
                                            onChange={(e) => setSelectedMonth(e.target.value)}
                                            sx={{
                                                borderRadius: '10px',
                                                backgroundColor: '#FDF0F7',
                                                fontWeight: 800,
                                                fontSize: '0.88rem',
                                                color: '#ED018F',
                                                height: 38,
                                                '.MuiOutlinedInput-notchedOutline': { borderColor: '#ED018F', borderWidth: '1.5px' },
                                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#3D1856' },
                                            }}
                                        >
                                            {monthsList.map((m) => (
                                                <MenuItem key={m.key} value={m.key} sx={{ fontWeight: m.key === 'all' ? 800 : 600 }}>
                                                    {m.key === 'all' ? '🗓️ ' : '• '} {m.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Box>
                            )}

                        </Box>
                    </Box>

                    {/* MAIN POSTER CONTAINER */}
                    <Paper
                        elevation={0}
                        sx={{
                            borderRadius: '20px',
                            backgroundColor: '#FFFFFF',
                            border: '1.5px solid rgba(61, 24, 86, 0.1)',
                            boxShadow: '0 12px 36px rgba(61, 24, 86, 0.06)',
                            p: { xs: 2.5, sm: 3.5, md: 4.5 },
                            position: 'relative',
                            overflow: 'hidden',
                            mb: 4.5,
                        }}
                    >
                        {/* Section Header */}
                        <Box sx={{ textAlign: 'center', mb: 4 }}>
                            <Typography
                                variant="overline"
                                sx={{
                                    color: '#ED018F',
                                    fontWeight: 800,
                                    letterSpacing: '0.16em',
                                    fontSize: '0.82rem',
                                    display: 'block',
                                    mb: 0.3,
                                }}
                            >
                                GOVT RSRM LYING IN HOSPITAL
                            </Typography>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontWeight: 900,
                                    fontSize: { xs: '1.5rem', sm: '2.0rem', md: '2.2rem' },
                                    color: '#1F2A44',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.03em',
                                }}
                            >
                                Key Metrics Overview — {data.periodLabel}
                            </Typography>
                        </Box>

                        {/* ══════════════════════════════════════════════════════════════════════
                            ROWS 1–3: FIRST 15 METRIC CARDS (5-Column Grid)
                            ══════════════════════════════════════════════════════════════════════ */}
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: 'repeat(2, 1fr)',
                                    sm: 'repeat(3, 1fr)',
                                    md: 'repeat(4, 1fr)',
                                    lg: 'repeat(5, 1fr)',
                                },
                                gap: { xs: 1.5, sm: 2 },
                                mb: { xs: 1.5, sm: 2 },
                            }}
                        >
                            {metricCards.slice(0, 15).map((card, idx) => renderCard(card, idx))}
                        </Box>

                        {/* ══════════════════════════════════════════════════════════════════════
                            ROW 4: LAST 4 METRIC CARDS (CENTER ALIGNED)
                            (Neonatal Death, Bed Occupancy Rate, MMR, PMR)
                            ══════════════════════════════════════════════════════════════════════ */}
                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                justifyContent: 'center',
                                gap: { xs: 1.5, sm: 2 },
                                mb: 5,
                                width: '100%',
                            }}
                        >
                            {metricCards.slice(15).map((card, idx) => (
                                <Box
                                    key={idx + 15}
                                    sx={{
                                        width: {
                                            xs: 'calc(50% - 10px)',
                                            sm: 'calc(33.33% - 14px)',
                                            md: 'calc(25% - 16px)',
                                            lg: 'calc(20% - 16px)',
                                        },
                                    }}
                                >
                                    {renderCard(card, idx + 15)}
                                </Box>
                            ))}
                        </Box>

                        {/* =========================================================================
                            3 INTERACTIVE GRAPHICAL VISUALIZATION CHARTS
                            ========================================================================= */}
                        <Box sx={{ mb: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
                                <BarChartIcon sx={{ color: '#ED018F', fontSize: 24 }} />
                                <Typography sx={{ fontWeight: 800, color: '#3D1856', fontSize: '1.1rem', fontFamily: '"Times New Roman", Times, serif' }}>
                                    Statistical Data Visualizations ({data.periodLabel})
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                                    gap: 3,
                                }}
                            >
                                {/* CHART 1: DELIVERY TRENDS (Bar Chart) */}
                                <Paper
                                    elevation={0}
                                    sx={{
                                        borderRadius: '16px',
                                        border: '1.5px solid rgba(61, 24, 86, 0.1)',
                                        backgroundColor: '#FAFAFC',
                                        p: 2.5,
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            alignSelf: 'center',
                                            backgroundColor: '#3D1856',
                                            color: '#FFFFFF',
                                            px: 2.5,
                                            py: 0.6,
                                            borderRadius: '50px',
                                            fontWeight: 800,
                                            fontSize: '0.82rem',
                                            letterSpacing: '0.03em',
                                            mb: 3,
                                        }}
                                    >
                                        Delivery Modes Comparison
                                    </Box>

                                    {/* SVG Bar Chart */}
                                    <Box sx={{ width: '100%', height: 240 }}>
                                        <svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="none">
                                            {/* Y-Axis lines */}
                                            {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
                                                const y = 180 - pct * 140;
                                                const val = Math.round(data.totalDeliveries * pct);
                                                return (
                                                    <g key={i}>
                                                        <line x1="45" y1={y} x2="285" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                                                        <text x="38" y={y + 4} textAnchor="end" fill="#64748B" fontSize="9" fontWeight="700">
                                                            {val > 999 ? `${(val / 1000).toFixed(1)}k` : val}
                                                        </text>
                                                    </g>
                                                );
                                            })}

                                            {/* 3 Bars: Total, Normal, LSCS */}
                                            {[
                                                { label: 'Total', count: data.totalDeliveries, color: '#3D1856' },
                                                { label: 'Normal', count: data.normalDeliveries, color: '#ED018F' },
                                                { label: 'LSCS', count: data.lscs, color: '#C0298F' },
                                            ].map((b, idx) => {
                                                const maxVal = data.totalDeliveries || 1;
                                                const barH = (b.count / maxVal) * 140;
                                                const x = 70 + idx * 75;
                                                const y = 180 - barH;

                                                return (
                                                    <g key={idx}>
                                                        <text x={x + 22} y={y - 6} textAnchor="middle" fill="#1F2A44" fontSize="11" fontWeight="800">
                                                            {b.count.toLocaleString()}
                                                        </text>
                                                        <rect x={x} y={y} width="44" height={barH} rx="6" fill={b.color} />
                                                        <text x={x + 22} y="200" textAnchor="middle" fill="#1F2A44" fontSize="11" fontWeight="700">
                                                            {b.label}
                                                        </text>
                                                    </g>
                                                );
                                            })}
                                        </svg>
                                    </Box>
                                </Paper>

                                {/* CHART 2: NORMAL VS LSCS (Donut Chart) */}
                                <Paper
                                    elevation={0}
                                    sx={{
                                        borderRadius: '16px',
                                        border: '1.5px solid rgba(61, 24, 86, 0.1)',
                                        backgroundColor: '#FAFAFC',
                                        p: 2.5,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            backgroundColor: '#3D1856',
                                            color: '#FFFFFF',
                                            px: 2.5,
                                            py: 0.6,
                                            borderRadius: '50px',
                                            fontWeight: 800,
                                            fontSize: '0.82rem',
                                            letterSpacing: '0.03em',
                                            mb: 2,
                                        }}
                                    >
                                        Normal vs LSCS Proportion
                                    </Box>

                                    {/* Donut Chart Canvas */}
                                    <Box sx={{ position: 'relative', width: 180, height: 180, my: 1 }}>
                                        <svg width="180" height="180" viewBox="0 0 180 180">
                                            {/* Total Ring (LSCS background in purple) */}
                                            <circle cx="90" cy="90" r="65" fill="none" stroke="#3D1856" strokeWidth="26" />
                                            {/* Normal deliveries arc in pink */}
                                            <circle
                                                cx="90"
                                                cy="90"
                                                r="65"
                                                fill="none"
                                                stroke="#ED018F"
                                                strokeWidth="26"
                                                strokeDasharray={`${(normalPct / 100) * 408} 408`}
                                                strokeDashoffset="102"
                                                strokeLinecap="round"
                                            />
                                        </svg>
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
                                            }}
                                        >
                                            <Typography sx={{ fontWeight: 900, fontSize: '1.4rem', color: '#1F2A44', lineHeight: 1 }}>
                                                {normalPct}%
                                            </Typography>
                                            <Typography sx={{ fontSize: '0.72rem', color: '#5C5A66', fontWeight: 700, mt: 0.3 }}>
                                                Normal Rate
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Legend */}
                                    <Box sx={{ mt: 1.5, display: 'flex', flexDirection: 'column', gap: 0.8, width: '100%', px: 2 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Box sx={{ width: 12, height: 12, borderRadius: '3px', backgroundColor: '#ED018F' }} />
                                                <Typography sx={{ fontWeight: 700, fontSize: '0.8rem', color: '#1F2A44' }}>Normal Deliveries</Typography>
                                            </Box>
                                            <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#ED018F' }}>{normalPct}%</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Box sx={{ width: 12, height: 12, borderRadius: '3px', backgroundColor: '#3D1856' }} />
                                                <Typography sx={{ fontWeight: 700, fontSize: '0.8rem', color: '#1F2A44' }}>LSCS (Caesarean)</Typography>
                                            </Box>
                                            <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#3D1856' }}>{lscsPct}%</Typography>
                                        </Box>
                                    </Box>
                                </Paper>

                                {/* CHART 3: 2026 MONTHLY ADMISSIONS & DELIVERIES (Line Chart) */}
                                <Paper
                                    elevation={0}
                                    sx={{
                                        borderRadius: '16px',
                                        border: '1.5px solid rgba(61, 24, 86, 0.1)',
                                        backgroundColor: '#FAFAFC',
                                        p: 2.5,
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            alignSelf: 'center',
                                            backgroundColor: '#3D1856',
                                            color: '#FFFFFF',
                                            px: 2.5,
                                            py: 0.6,
                                            borderRadius: '50px',
                                            fontWeight: 800,
                                            fontSize: '0.82rem',
                                            letterSpacing: '0.03em',
                                            mb: 1.5,
                                        }}
                                    >
                                        {selectedYear === '2026' ? '2026 Jan–Aug Admissions & Deliveries' : 'Admissions vs Deliveries Trend'}
                                    </Box>

                                    {/* Line Chart Legend */}
                                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                                            <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ED018F' }} />
                                            <Typography sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.75rem' }}>Admissions</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                                            <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#3D1856' }} />
                                            <Typography sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.75rem' }}>Deliveries</Typography>
                                        </Box>
                                    </Box>

                                    {/* SVG Line Chart */}
                                    <Box sx={{ width: '100%', height: 210 }}>
                                        <svg width="100%" height="100%" viewBox="0 0 300 180" preserveAspectRatio="none">
                                            {/* Grid */}
                                            {[0, 1, 2, 3].map((g) => {
                                                const y = 150 - g * 40;
                                                return <line key={g} x1="25" y1={y} x2="285" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />;
                                            })}

                                            {/* Plot Jan-Aug monthly breakdown for 2026 */}
                                            {(() => {
                                                const pts = [
                                                    { month: 'Jan', admissions: 1665, deliveries: 525 },
                                                    { month: 'Feb', admissions: 1845, deliveries: 544 },
                                                    { month: 'Mar', admissions: 2091, deliveries: 631 },
                                                    { month: 'Apr', admissions: 2184, deliveries: 669 },
                                                    { month: 'May', admissions: 2315, deliveries: 761 },
                                                    { month: 'Jun', admissions: 2172, deliveries: 669 },
                                                    { month: 'Jul', admissions: 2167, deliveries: 667 },
                                                    { month: 'Aug', admissions: 2235, deliveries: 722 },
                                                ];

                                                if (selectedYear === '2026') {
                                                    const maxVal = 2500;
                                                    const admPoints = pts.map((p, i) => `${40 + i * 32},${150 - (p.admissions / maxVal) * 120}`).join(' ');
                                                    const delPoints = pts.map((p, i) => `${40 + i * 32},${150 - (p.deliveries / maxVal) * 120}`).join(' ');

                                                    return (
                                                        <g>
                                                            <polyline fill="none" stroke="#ED018F" strokeWidth="2.5" points={admPoints} />
                                                            <polyline fill="none" stroke="#3D1856" strokeWidth="2.5" points={delPoints} />
                                                            {pts.map((p, i) => (
                                                                <g key={i}>
                                                                    <circle cx={40 + i * 32} cy={150 - (p.admissions / maxVal) * 120} r="3.5" fill="#ED018F" />
                                                                    <circle cx={40 + i * 32} cy={150 - (p.deliveries / maxVal) * 120} r="3.5" fill="#3D1856" />
                                                                    <text x={40 + i * 32} y="168" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">
                                                                        {p.month}
                                                                    </text>
                                                                </g>
                                                            ))}
                                                        </g>
                                                    );
                                                }

                                                // Multi-year comparison for other years
                                                const recentYears = ['2016', '2018', '2020', '2022', '2024', '2025'];
                                                const maxVal = 35000;
                                                const admPts = recentYears.map((yr, i) => `${45 + i * 44},${150 - (annualStats[yr].admissions / maxVal) * 120}`).join(' ');
                                                const delPts = recentYears.map((yr, i) => `${45 + i * 44},${150 - (annualStats[yr].totalDeliveries / maxVal) * 120}`).join(' ');

                                                return (
                                                    <g>
                                                        <polyline fill="none" stroke="#ED018F" strokeWidth="2.5" points={admPts} />
                                                        <polyline fill="none" stroke="#3D1856" strokeWidth="2.5" points={delPts} />
                                                        {recentYears.map((yr, i) => (
                                                            <g key={i}>
                                                                <circle cx={45 + i * 44} cy={150 - (annualStats[yr].admissions / maxVal) * 120} r="3.5" fill="#ED018F" />
                                                                <circle cx={45 + i * 44} cy={150 - (annualStats[yr].totalDeliveries / maxVal) * 120} r="3.5" fill="#3D1856" />
                                                                <text x={45 + i * 44} y="168" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">
                                                                    {yr}
                                                                </text>
                                                            </g>
                                                        ))}
                                                    </g>
                                                );
                                            })()}
                                        </svg>
                                    </Box>
                                </Paper>
                            </Box>
                        </Box>
                    </Paper>

                    {/* =========================================================================
                        OFFICIAL DATA TABLE (TOGGLE BETWEEN ANNUAL & 2026 MONTHLY BREAKDOWN)
                        ========================================================================= */}
                    <Paper
                        elevation={0}
                        sx={{
                            borderRadius: '20px',
                            backgroundColor: '#FFFFFF',
                            border: '1.5px solid rgba(61, 24, 86, 0.1)',
                            p: { xs: 2, sm: 3.5 },
                            boxShadow: '0 8px 24px rgba(61, 24, 86, 0.05)',
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', mb: 2, gap: 1.5 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <TableChartIcon sx={{ color: '#ED018F', fontSize: 24 }} />
                                <Typography sx={{ fontWeight: 800, color: '#3D1856', fontSize: '1.05rem', fontFamily: '"Times New Roman", Times, serif' }}>
                                    {tableMode === 'annual' ? 'Complete Statistics Record (2016 – 2026 Till August)' : '2026 Monthly Breakdown Record (Jan – Aug 2026)'}
                                </Typography>
                            </Box>

                            {/* Table Mode Switch Buttons */}
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Button
                                    size="small"
                                    onClick={() => setTableMode('annual')}
                                    sx={{
                                        fontWeight: 800,
                                        fontSize: '0.75rem',
                                        borderRadius: '8px',
                                        backgroundColor: tableMode === 'annual' ? '#3D1856' : '#FAFAFC',
                                        color: tableMode === 'annual' ? '#FFFFFF' : '#1F2A44',
                                        border: '1px solid rgba(61, 24, 86, 0.15)',
                                        '&:hover': { backgroundColor: tableMode === 'annual' ? '#2A0F3D' : '#FDF0F7' },
                                    }}
                                >
                                    Annual View (2016–2026)
                                </Button>
                                <Button
                                    size="small"
                                    onClick={() => setTableMode('monthly2026')}
                                    sx={{
                                        fontWeight: 800,
                                        fontSize: '0.75rem',
                                        borderRadius: '8px',
                                        backgroundColor: tableMode === 'monthly2026' ? '#ED018F' : '#FAFAFC',
                                        color: tableMode === 'monthly2026' ? '#FFFFFF' : '#1F2A44',
                                        border: '1px solid rgba(237, 1, 143, 0.3)',
                                        '&:hover': { backgroundColor: tableMode === 'monthly2026' ? '#C0298F' : '#FDF0F7' },
                                    }}
                                >
                                    2026 Monthly View
                                </Button>
                            </Box>
                        </Box>

                        {/* TABLE CONTENT */}
                        <TableContainer sx={{ maxHeight: 520, borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                            <Table stickyHeader size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ backgroundColor: '#3D1856', color: '#FFFFFF', fontWeight: 800, fontSize: '0.78rem' }}>S.No</TableCell>
                                        <TableCell sx={{ backgroundColor: '#3D1856', color: '#FFFFFF', fontWeight: 800, fontSize: '0.78rem', minWidth: 190 }}>Particulars</TableCell>

                                        {tableMode === 'annual' ? (
                                            // 11 Years Columns
                                            yearsList.slice().reverse().map((yr) => (
                                                <TableCell
                                                    key={yr}
                                                    align="right"
                                                    sx={{
                                                        backgroundColor: yr === '2026' ? '#ED018F' : '#3D1856',
                                                        color: '#FFFFFF',
                                                        fontWeight: 800,
                                                        fontSize: '0.78rem',
                                                        whiteSpace: 'nowrap',
                                                    }}
                                                >
                                                    {yr === '2026' ? '2026 (Aug)' : yr}
                                                </TableCell>
                                            ))
                                        ) : (
                                            // 2026 8 Months Columns
                                            ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'].map((m) => (
                                                <TableCell
                                                    key={m}
                                                    align="right"
                                                    sx={{
                                                        backgroundColor: '#ED018F',
                                                        color: '#FFFFFF',
                                                        fontWeight: 800,
                                                        fontSize: '0.78rem',
                                                        textTransform: 'uppercase',
                                                        whiteSpace: 'nowrap',
                                                    }}
                                                >
                                                    {m}-26
                                                </TableCell>
                                            ))
                                        )}
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {[
                                        { sNo: 1, label: 'Total Outpatients', key: 'outpatients' },
                                        { sNo: 2, label: 'Inpatients admissions', key: 'admissions' },
                                        { sNo: 3, label: 'Total Deliveries', key: 'totalDeliveries' },
                                        { sNo: 4, label: 'Total Live Birth', key: 'liveBirths' },
                                        { sNo: 5, label: 'Normal Deliveries', key: 'normalDeliveries' },
                                        { sNo: 6, label: 'LSCS', key: 'lscs' },
                                        { sNo: 7, label: 'Forceps', key: 'forceps' },
                                        { sNo: 8, label: 'Vaccum Extraction', key: 'vaccum' },
                                        { sNo: 9, label: 'Breech', key: 'breech' },
                                        { sNo: 10, label: 'Laparoscopic Sterilization', key: 'lapSterilization' },
                                        { sNo: 11, label: 'Total Sterilization', key: 'totalSterilization' },
                                        { sNo: 12, label: 'Total Major Operation', key: 'majorOperations' },
                                        { sNo: 13, label: 'Total Minor Operation', key: 'minorOperations' },
                                        { sNo: 14, label: 'Maj. Gynaec', key: 'majorGynaec' },
                                        { sNo: 15, label: 'Maternal Death', key: 'maternalDeath' },
                                        { sNo: 16, label: 'Neonatal Death', key: 'neonatalDeath' },
                                        { sNo: 17, label: 'BOR', key: 'bor' },
                                        { sNo: 18, label: 'MMR', key: 'mmr' },
                                        { sNo: 19, label: 'PMR', key: 'pmr' },
                                    ].map((row, idx) => (
                                        <TableRow key={row.sNo} hover sx={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFC' }}>
                                            <TableCell sx={{ fontWeight: 700, fontSize: '0.78rem', color: '#5C5A66' }}>{row.sNo}</TableCell>
                                            <TableCell sx={{ fontWeight: 700, fontSize: '0.82rem', color: '#1F2A44' }}>{row.label}</TableCell>

                                            {tableMode === 'annual' ? (
                                                yearsList.slice().reverse().map((yr) => {
                                                    const val = yr === '2026' ? monthly2026Data.all[row.key] : annualStats[yr][row.key];
                                                    return (
                                                        <TableCell key={yr} align="right" sx={{ fontWeight: 600, fontSize: '0.8rem', color: '#1F2A44' }}>
                                                            {typeof val === 'number' ? val.toLocaleString() : val}
                                                        </TableCell>
                                                    );
                                                })
                                            ) : (
                                                ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'].map((m) => {
                                                    const val = monthly2026Data[m][row.key];
                                                    return (
                                                        <TableCell key={m} align="right" sx={{ fontWeight: 600, fontSize: '0.8rem', color: '#1F2A44' }}>
                                                            {typeof val === 'number' ? val.toLocaleString() : val}
                                                        </TableCell>
                                                    );
                                                })
                                            )}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>

                </Container>
            </Box>

            {/* Main Website Footer */}
            <Footer />
        </Box>
    );
};

export default HospitalDataPage;