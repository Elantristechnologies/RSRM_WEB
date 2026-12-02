import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  IconButton,
  Button,
  Dialog,
  DialogContent,
  Tooltip,
  Fab,
  Stack,
  Chip,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PregnantWomanIcon from '@mui/icons-material/PregnantWoman';
import BiotechIcon from '@mui/icons-material/Biotech';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import HearingIcon from '@mui/icons-material/Hearing';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CleanHandsIcon from '@mui/icons-material/CleanHands';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import DepartmentStaffAnalytics from './DepartmentStaffAnalytics';
import PersonIcon from '@mui/icons-material/Person';
import GroupsIcon from '@mui/icons-material/Groups';
import ChildFriendlyIcon from '@mui/icons-material/ChildFriendly';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import ScienceIcon from '@mui/icons-material/Science';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import SchoolIcon from '@mui/icons-material/School';
import ApartmentIcon from '@mui/icons-material/Apartment';
import MapIcon from '@mui/icons-material/Map';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import CloseIcon from '@mui/icons-material/Close';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

// FLOOR MAP DIRECTORY CAD IMAGE ASSET: (src/assets/FLOOR MAP.png)
import floorMapImg from '../assets/FLOOR MAP.png';

// =================================================================================
// 20 CLINICAL CARE SERVICES CARDS ARRAY (src/components/ClinicalServices.jsx):
// Edit items in this list to add, remove, or modify any clinical service card,
// title, subtitle, bullet points, icon, or category theme colors!
// =================================================================================
const all20ServicesCards = [
  {
    id: 1,
    title: 'Obstetric Care & 24hr CEMONC',
    subtitle: '24 Hours Maternal Care',
    icon: <PregnantWomanIcon sx={{ fontSize: 32 }} />,
    bg: '#E8F5E9',
    color: '#2E7D32',
    borderColor: '#A5D6A7',
    bullets: ['Obstetric Care and 24 hour CEMONC services', 'Round-the-clock emergency maternal care', 'High-risk obstetrics & delivery unit'],
  },
  {
    id: 2,
    title: 'Gynaecological Laparoscopy',
    subtitle: 'Advanced Surgical Care',
    icon: <BiotechIcon sx={{ fontSize: 32 }} />,
    bg: '#F3E5F5',
    color: '#7B1FA2',
    borderColor: '#CE93D8',
    bullets: ['Gynaecological Services with advanced Laparoscopic surgery', 'Minimally invasive gynecological procedures', 'Specialized surgical recovery care'],
  },
  {
    id: 3,
    title: 'NICU Care',
    subtitle: 'Specialized Paediatric Care',
    icon: <ChildCareIcon sx={{ fontSize: 32 }} />,
    bg: '#E3F2FD',
    color: '#1565C0',
    borderColor: '#90CAF9',
    bullets: ['NICU Care & Preterm Intensive Care Unit', 'Specialized newborn life support & monitoring', 'Dedicated neonatal nursing team'],
  },
  {
    id: 4,
    title: 'Family Planning Services',
    subtitle: 'Reproductive Care',
    icon: <FamilyRestroomIcon sx={{ fontSize: 32 }} />,
    bg: '#FFF3E0',
    color: '#E65100',
    borderColor: '#FFCC80',
    bullets: ['Family Planning Services & comprehensive guidance', 'Post-partum contraceptive advice & counseling', 'Free contraceptive methods distribution'],
  },
  {
    id: 5,
    title: 'Immunisation',
    subtitle: 'Infant Vaccinations',
    icon: <VaccinesIcon sx={{ fontSize: 32 }} />,
    bg: '#E0F2F1',
    color: '#00695C',
    borderColor: '#80CBC4',
    bullets: ['Routine newborn & infant immunisation', 'Essential vaccination schedule management', 'Dedicated weekly immunization clinics'],
  },
  {
    id: 6,
    title: 'Audiometry for Newborn',
    subtitle: 'Hearing Screening',
    icon: <HearingIcon sx={{ fontSize: 32 }} />,
    bg: '#FCE4EC',
    color: '#C2185B',
    borderColor: '#F48FB1',
    bullets: ['Audiometry for new born infants', 'Non-invasive Otoacoustic Emission (OAE) testing', 'Early hearing defect detection unit'],
  },
  {
    id: 7,
    title: 'ICU Care & Ventilators',
    subtitle: 'Intensive Life Support',
    icon: <MonitorHeartIcon sx={{ fontSize: 32 }} />,
    bg: '#FFF3E0',
    color: '#E65100',
    borderColor: '#FFCC80',
    bullets: ['Availability of ICU Care with ventilators', '24/7 critical maternal care support', 'Advanced hemodynamic monitoring'],
  },
  {
    id: 8,
    title: 'Cancer Screening',
    subtitle: 'Early Prevention & Care',
    icon: <MedicalServicesIcon sx={{ fontSize: 32 }} />,
    bg: '#FCE4EC',
    color: '#C2185B',
    borderColor: '#F48FB1',
    bullets: ['Cancer Screening (Mammogram & Colposcopy)', 'Digital Mammography for breast screening', 'Colposcopy evaluation for cervical health'],
  },
  {
    id: 9,
    title: 'Infertility Treatment (IUI)',
    subtitle: 'Reproductive Medicine',
    icon: <CleanHandsIcon sx={{ fontSize: 32 }} />,
    bg: '#E8F5E9',
    color: '#2E7D32',
    borderColor: '#A5D6A7',
    bullets: ['Infertility treatment - IUI services', 'Intrauterine Insemination clinical procedures', 'Comprehensive fertility evaluation & workup'],
  },
  {
    id: 10,
    title: 'Adolescent Clinic',
    subtitle: 'Youth Health',
    icon: <HealthAndSafetyIcon sx={{ fontSize: 32 }} />,
    bg: '#E0F7FA',
    color: '#00838F',
    borderColor: '#80DEEA',
    bullets: ['Adolescent Health Clinic guidance', 'Pubertal health and nutrition support', 'Anemia correction & wellness counseling'],
  },
  {
    id: 11,
    title: 'Post Menopausal Clinic',
    subtitle: 'Senior Women Wellness',
    icon: <PersonIcon sx={{ fontSize: 32 }} />,
    bg: '#FFF8E1',
    color: '#F57F17',
    borderColor: '#FFE082',
    bullets: ['Post Menopausal Health Clinic', 'Hormonal replacement & bone health guidance', 'Comprehensive senior women screening'],
  },
  {
    id: 12,
    title: 'Tumour Board Service',
    subtitle: 'Oncology Review',
    icon: <GroupsIcon sx={{ fontSize: 32 }} />,
    bg: '#EDE7F6',
    color: '#512DA8',
    borderColor: '#B39DDB',
    bullets: ['Multidisciplinary Tumour Board Service', 'Customized gynec-oncology case evaluation', 'Specialized surgical & oncology planning'],
  },
  {
    id: 13,
    title: 'Preterm Clinic',
    subtitle: 'High-Risk Follow-Up',
    icon: <ChildFriendlyIcon sx={{ fontSize: 32 }} />,
    bg: '#E1F5FE',
    color: '#0277BD',
    borderColor: '#81D4FA',
    bullets: ['Preterm Clinic for premature baby follow-up', 'High-risk infant growth assessment', 'Developmental milestone tracking'],
  },
  {
    id: 14,
    title: 'KMC (Kangaroo Care)',
    subtitle: 'Thermal Care',
    icon: <VolunteerActivismIcon sx={{ fontSize: 32 }} />,
    bg: '#FCE4EC',
    color: '#AD1457',
    borderColor: '#F48FB1',
    bullets: ['KMC (Kangaroo Mother Care) unit', 'Skin-to-skin thermal regulation for infants', 'Enhanced maternal bonding & lactation support'],
  },
  {
    id: 15,
    title: '24 hrs Lab & X-Ray',
    subtitle: 'Diagnostic Testing',
    icon: <ScienceIcon sx={{ fontSize: 32 }} />,
    bg: '#E0F2F1',
    color: '#004D40',
    borderColor: '#80CBC4',
    bullets: ['24 hrs Laboratory service and X ray imaging', 'Emergency biochemistry & hematology testing', 'Round-the-clock diagnostic imaging'],
  },
  {
    id: 16,
    title: 'Ultrasound Services',
    subtitle: 'Gynaec & Obstetric Imaging',
    icon: <MedicalServicesIcon sx={{ fontSize: 32 }} />,
    bg: '#F3E5F5',
    color: '#8E24AA',
    borderColor: '#CE93D8',
    bullets: ['Ultrasound services for Gynaec and Obstetric cases', 'High-resolution Doppler fetal anomaly scans', 'Pelvic & obstetric ultrasonography'],
  },
  {
    id: 17,
    title: 'Blood Component Separation',
    subtitle: 'Blood Bank Unit',
    icon: <BloodtypeIcon sx={{ fontSize: 32 }} />,
    bg: '#FFEBEE',
    color: '#C62828',
    borderColor: '#EF9A9A',
    bullets: ['Advanced Blood Component Separation', 'PRBC, FFP & Platelet component processing', '24/7 emergency blood bank supply'],
  },
  {
    id: 18,
    title: 'JSSK Scheme',
    subtitle: 'Janani Shishu Suraksha',
    icon: <LocalHospitalIcon sx={{ fontSize: 32 }} />,
    bg: '#E8F5E9',
    color: '#2E7D32',
    borderColor: '#A5D6A7',
    bullets: ['JSSK (Janani Shishu Suraksha Karyakram)', '100% free maternal care & delivery entitlements', 'Free emergency transport & nutritious diet'],
  },
  {
    id: 19,
    title: 'Mentoring Chennai Corp',
    subtitle: 'Public Health (Zone 1-5)',
    icon: <SchoolIcon sx={{ fontSize: 32 }} />,
    bg: '#E3F2FD',
    color: '#1565C0',
    borderColor: '#90CAF9',
    bullets: ['Mentoring of Chennai Corporation Zone 1-5', 'Clinical quality audit & staff mentoring', 'Zone 1-5 maternal referral pathway support'],
  },
  {
    id: 20,
    title: 'Special Ward',
    subtitle: 'Inpatient Care',
    icon: <LocalHospitalIcon sx={{ fontSize: 32 }} />,
    bg: '#FFF8E1',
    color: '#E65100',
    borderColor: '#FFE082',
    bullets: ['Availability of Special Ward for inpatient care', 'Private post-operative & recovery rooms', 'Dedicated maternal & nursing attention'],
  },
];

// =================================================================================
// GOVERNMENT WELFARE SCHEMES ARRAY (src/components/ClinicalServices.jsx):
// Edit items in this list to add, remove, or modify any government welfare scheme,
// scheme code, full title, or description (JSY, JSSK, PMSMA, MTM, SUMAN, LaQshya).
// =================================================================================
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

const ClinicalServices = () => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  // Fullscreen Interactive Zoom & Pan State for Floor Map
  const [openMapModal, setOpenMapModal] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleOpenMap = () => {
    setOpenMapModal(true);
    setZoomScale(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handleCloseMap = () => {
    setOpenMapModal(false);
    setZoomScale(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPanPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoomScale(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (zoomScale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panPosition.x, y: e.clientY - panPosition.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoomScale > 1) {
      setPanPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleWheel = (e) => {
    if (openMapModal) {
      if (e.deltaY < 0) {
        setZoomScale((prev) => Math.min(prev + 0.25, 4));
      } else {
        setZoomScale((prev) => {
          const next = Math.max(prev - 0.25, 1);
          if (next === 1) setPanPosition({ x: 0, y: 0 });
          return next;
        });
      }
    }
  };

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="services"
      sx={{
        pt: { xs: 6, md: 9 },
        pb: { xs: 2, md: 3 },
        backgroundColor: '#FAFAFC',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        {/* Header 1: Specialities Provided */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="overline"
            sx={{
              color: '#ED018F',
              fontWeight: 800,
              letterSpacing: '0.18em',
              fontSize: { xs: '0.85rem', sm: '0.95rem' },
              display: 'block',
              mb: 0.8,
            }}
          >
            GOVT RSRM LYING IN HOSPITAL
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Times New Roman", Times, serif',
              fontWeight: 800,
              color: '#1F2A44',
              fontSize: { xs: '1.6rem', sm: '2.3rem', md: '2.8rem' },
              lineHeight: 1.2,
              mb: 1,
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
            }}
          >
            SPECIALITIES & FACILITIES PROVIDED
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              color: '#5C5A66',
              fontWeight: 700,
              fontSize: { xs: '1.0rem', md: '1.15rem' },
              letterSpacing: '0.05em',
            }}
          >
            Services available:-
          </Typography>
        </Box>

        {/* Carousel Container with Side Arrow Buttons */}
        <Box sx={{ position: 'relative', px: { xs: 2, sm: 4, md: 6 } }}>
          {/* Left Arrow Button */}
          <IconButton
            onClick={() => handleScroll('left')}
            aria-label="Scroll left"
            sx={{
              position: 'absolute',
              left: { xs: -12, sm: -6, md: 4 },
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              backgroundColor: '#FFFFFF',
              color: '#3D1856',
              border: '2px solid rgba(192, 41, 143, 0.25)',
              boxShadow: '0 8px 24px rgba(61, 24, 86, 0.15)',
              width: { xs: 34, sm: 44, md: 50 },
              height: { xs: 34, sm: 44, md: 50 },
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#C0298F',
                color: '#FFFFFF',
                borderColor: '#C0298F',
                transform: 'translateY(-50%) scale(1.1)',
              },
            }}
          >
            <ChevronLeftIcon sx={{ fontSize: { xs: 20, sm: 28, md: 32 } }} />
          </IconButton>

          {/* Right Arrow Button */}
          <IconButton
            onClick={() => handleScroll('right')}
            aria-label="Scroll right"
            sx={{
              position: 'absolute',
              right: { xs: -12, sm: -6, md: 4 },
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              backgroundColor: '#FFFFFF',
              color: '#3D1856',
              border: '2px solid rgba(192, 41, 143, 0.25)',
              boxShadow: '0 8px 24px rgba(61, 24, 86, 0.15)',
              width: { xs: 34, sm: 44, md: 50 },
              height: { xs: 34, sm: 44, md: 50 },
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#C0298F',
                color: '#FFFFFF',
                borderColor: '#C0298F',
                transform: 'translateY(-50%) scale(1.1)',
              },
            }}
          >
            <ChevronRightIcon sx={{ fontSize: { xs: 20, sm: 28, md: 32 } }} />
          </IconButton>

          {/* Horizontal Scroll Track (2 Cards Per View on Mobile) */}
          <Box
            ref={scrollRef}
            sx={{
              display: 'flex',
              gap: { xs: 1.5, sm: 2.5, md: 3 },
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              py: 2.5,
              px: 0.5,
              '&::-webkit-scrollbar': { display: 'none' },
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
            }}
          >
            {all20ServicesCards.map((service) => (
              <Card
                key={service.id}
                elevation={0}
                sx={{
                  minWidth: { xs: 'calc(50% - 6px)', sm: 245, md: 260 },
                  maxWidth: { xs: 'calc(50% - 6px)', sm: 245, md: 260 },
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: { xs: 1.2, sm: 2, md: 2.3 },
                  borderRadius: { xs: '16px', sm: '22px' },
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${service.borderColor}`,
                  boxShadow: '0 6px 20px rgba(61, 24, 86, 0.04)',
                  transition: 'all 0.35s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 14px 30px rgba(61, 24, 86, 0.12)',
                    borderColor: service.color,
                  },
                }}
              >
                {/* Top Rounded Square Icon Badge */}
                <Box
                  sx={{
                    width: { xs: 38, sm: 46, md: 50 },
                    height: { xs: 38, sm: 46, md: 50 },
                    borderRadius: { xs: '10px', sm: '14px' },
                    backgroundColor: service.bg,
                    color: service.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: { xs: 1, sm: 1.5 },
                    flexShrink: 0,
                    '& svg': {
                      fontSize: { xs: 20, sm: 26, md: 32 },
                    },
                  }}
                >
                  {service.icon}
                </Box>

                <CardContent sx={{ p: 0, '&:last-child': { pb: 0 }, width: '100%', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  {/* Category / Service Main Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      fontFamily: '"Times New Roman", Times, serif',
                      fontSize: { xs: '0.725rem', sm: '0.85rem', md: '0.9rem' },
                      color: '#1F2A44',
                      mb: 0.3,
                      lineHeight: 1.2,
                      textTransform: 'uppercase',
                    }}
                  >
                    {service.title}
                  </Typography>

                  {/* Subtitle Tag in Category Color */}
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: '0.625rem', sm: '0.725rem', md: '0.765rem' },
                      color: service.color,
                      display: 'block',
                      mb: { xs: 1, sm: 1.5 },
                    }}
                  >
                    {service.subtitle}
                  </Typography>

                  {/* Bullet Points List inside Box */}
                  <Box sx={{ textAlign: 'left', mb: 1.5, flexGrow: 1 }}>
                    {service.bullets.map((bullet, i) => (
                      <Typography
                        key={i}
                        variant="body2"
                        sx={{
                          fontSize: { xs: '0.65rem', sm: '0.75rem', md: '0.785rem' },
                          color: '#4A4856',
                          lineHeight: 1.35,
                          mb: 0.6,
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 0.5,
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            color: service.color,
                            fontWeight: 800,
                            fontSize: '0.8rem',
                            lineHeight: 1,
                            mt: 0.1,
                          }}
                        >
                          •
                        </Box>
                        {bullet}
                      </Typography>
                    ))}
                  </Box>

                  {/* Bottom Action Pill Button */}
                  <Button
                    variant="outlined"
                    onClick={() => {
                      navigate(`/services?id=${service.id}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    sx={{
                      borderColor: service.color,
                      color: service.color,
                      borderRadius: '20px',
                      py: { xs: 0.4, sm: 0.6 },
                      px: { xs: 1, sm: 2 },
                      fontSize: { xs: '0.625rem', sm: '0.725rem' },
                      fontWeight: 700,
                      width: '100%',
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: service.bg,
                        borderColor: service.color,
                      },
                    }}
                  >
                    Know More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Interactive Floor Map Section placed at the bottom of Service Boxes */}
        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          {/* Header 2: Floor Map */}
          <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
            <Typography
              variant="overline"
              sx={{
                color: '#ED018F',
                fontWeight: 800,
                letterSpacing: '0.18em',
                fontSize: { xs: '0.85rem', sm: '0.95rem' },
                display: 'block',
                mb: 0.8,
              }}
            >
              HOSPITAL DIRECTORY
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 800,
                color: '#1F2A44',
                fontSize: { xs: '1.6rem', sm: '2.3rem', md: '2.8rem' },
                lineHeight: 1.2,
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
              }}
            >
              HOSPITAL FLOOR MAP DIRECTORY
            </Typography>
          </Box>

          {/* Floor Map Image Container (Clean Clickable Preview) */}
          <Box
            onClick={handleOpenMap} // Click panna Full Screen Zoom Map Popup open aagum
            sx={{
              position: 'relative',
              width: 'fit-content', // Image bounds ku tight ah fit aagum (Extra left/right space remove aagum)
              maxWidth: '100%',
              mx: 'auto', // Horizontal center alignment
              borderRadius: '20px', // Card rounded corners (20px)
              overflow: 'hidden', // Cut sharp corners
              boxShadow: '0 12px 36px rgba(61, 24, 86, 0.1)', // Soft shadow
              border: '2px solid rgba(192, 41, 143, 0.25)', // Pink outline border
              backgroundColor: '#FFFFFF', // Clean White background
              p: { xs: 1, sm: 1.25, md: 1.5 }, // Equal 8px to 12px inner padding all 4 sides
              cursor: 'pointer', // Pointer finger cursor on hover
              transition: 'all 0.3s ease', // Smooth hover transition
              '&:hover': {
                boxShadow: '0 20px 50px rgba(237, 1, 143, 0.22)', // Glow shadow on hover
                borderColor: '#ED018F', // Bright pink border on hover
                transform: 'translateY(-2px)', // 2px lift up animation
              },
            }}
          >
            <Box
              component="img" // HTML img tag rendering
              src={floorMapImg} // Floor map image file path (src/assets/FLOOR MAP.png)
              alt="Govt RSRM Lying-in Hospital Floor Map Directory"
              sx={{
                width: '100%', // 100% width
                maxWidth: { xs: '100%', sm: 760, md: 840 }, // Responsive max width control (Mobile to Desktop)
                height: 'auto', // Height auto proportions
                display: 'block',
                borderRadius: '12px', // Inner image rounded corners
              }}
            />
          </Box>
        </Box>

        {/* Government Scheme Section placed directly below Floor Map */}
        <Box
          id="government-schemes"
          sx={{
            mt: { xs: 8, md: 10 },
            pt: { xs: 4, md: 6 },
            borderTop: '1px solid rgba(237, 1, 143, 0.15)',
            width: '100%',
          }}
        >
          {/* Header 3: Government Scheme */}
          <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            <Typography
              variant="overline"
              sx={{
                color: '#ED018F',
                fontWeight: 800,
                letterSpacing: '0.18em',
                fontSize: { xs: '0.85rem', sm: '0.95rem' },
                display: 'block',
                mb: 0.8,
              }}
            >
              WELFARE INITIATIVES
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 800,
                color: '#1F2A44',
                fontSize: { xs: '1.6rem', sm: '2.3rem', md: '2.8rem' },
                lineHeight: 1.2,
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
              }}
            >
              GOVERNMENT SCHEMES
            </Typography>
          </Box>

          {/* 2-Column Grid for Government Schemes */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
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
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        fontFamily: '"Times New Roman", Times, serif',
                        fontSize: { xs: '0.95rem', sm: '1.025rem' },
                        color: '#1F2A44',
                        mb: 0.6,
                        lineHeight: 1.3,
                      }}
                    >
                      {scheme.fullTitle}
                    </Typography>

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

          {/* Department Staff Strength & Analytics Box (Placed at the bottom of SCHEMES section) */}
          <DepartmentStaffAnalytics />
        </Box>
      </Container>

      {/* Clean Fullscreen Interactive Floor Map Lightbox Popup (No Top Bar) */}
      <Dialog
        open={openMapModal}
        onClose={handleCloseMap}
        maxWidth={false}
        fullScreen
        slotProps={{
          paper: {
            sx: {
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              backdropFilter: 'blur(12px)',
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden',
            },
          },
        }}>
        {/* Floating Top-Right Close Button (X) - No Top Bar */}
        <IconButton
          onClick={handleCloseMap}
          aria-label="Close popup"
          sx={{
            position: 'absolute',
            top: 20,
            right: 20,
            zIndex: 1200,
            backgroundColor: '#ED018F',
            color: '#FFFFFF',
            boxShadow: '0 4px 18px rgba(237, 1, 143, 0.45)',
            width: 44,
            height: 44,
            transition: 'all 0.25s ease',
            '&:hover': {
              backgroundColor: '#C0298F',
              transform: 'scale(1.12)',
            },
          }}
        >
          <CloseIcon fontSize="medium" />
        </IconButton>

        {/* Interactive Zoomable & Pannable Popup Area */}
        <DialogContent
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          sx={{
            p: 0,
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            userSelect: 'none',
            cursor: zoomScale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
            position: 'relative',
            backgroundColor: '#090D16',
          }}
        >
          <Box
            component="img"
            src={floorMapImg}
            alt="Govt RSRM Lying-in Hospital High Resolution Floor Map"
            draggable={false}
            sx={{
              maxWidth: '96vw',
              maxHeight: '94vh',
              objectFit: 'contain',
              transform: `scale(${zoomScale}) translate(${panPosition.x / zoomScale}px, ${panPosition.y / zoomScale}px)`,
              transition: isDragging ? 'none' : 'transform 0.25s ease-out',
              imageRendering: 'high-quality',
              filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.8))',
            }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ClinicalServices;
