// =================================================================================
// CLINICAL SERVICES DETAILS PAGE (src/pages/ServicesPage.jsx):
// Dedicated page for Clinical Care Services with alternating side picture layout
// matching product showcase design. Services show "UNDER DEVELOPMENT" status.
// =================================================================================
import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Chip,
    Paper,
    Button,
    Divider,
    Stack,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EngineeringIcon from '@mui/icons-material/Engineering';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Fallback Hospital image if a service image is missing
import hospitalSideImg from '../assets/HOPITAL_IMAGE.jpeg';

// Dynamic import of images for Specialities Provided Services from assets folder
const serviceImagesGlob = import.meta.glob('../assets/SPECIALITIES PROVIDED SERVICES/*.{jpeg,jpg,png}', { eager: true, import: 'default' });

const getServiceImage = (title) => {
    const matchingKey = Object.keys(serviceImagesGlob).find((key) => {
        const filename = key.split('/').pop().replace(/\.(jpeg|jpg|png)$/i, '');
        return filename.trim().toLowerCase() === title.trim().toLowerCase();
    });
    return matchingKey ? serviceImagesGlob[matchingKey] : hospitalSideImg;
};

// Background image for Services Hero Header (matching ResearchPage.jsx)
const SERVICES_HERO_BG = 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1600&q=80';

// Services dataset matching ClinicalServices.jsx
const servicesDetailsData = [
    {
        id: 1,
        title: 'Obstetric Care & 24hr CEMONC',
        subtitle: '24 Hours Maternal Care',
        category: 'MATERNAL HEALTH',
        bullets: [
            'Obstetric Care and 24 hour CEMONC services',
            'Round-the-clock emergency maternal care & high-risk deliveries',
            '24/7 dedicated obstetrician and surgical team',
        ],
    },
    {
        id: 2,
        title: 'Gynaecological Laparoscopy',
        subtitle: 'Advanced Surgical Care',
        category: 'SURGICAL CARE',
        bullets: [
            'Gynaecological Services with advanced Laparoscopic surgery',
            'Minimally invasive laparoscopic gynecological procedures',
            'Specialized post-operative recovery unit',
        ],
    },
    {
        id: 3,
        title: 'NICU Care',
        subtitle: 'Specialized Paediatric Care',
        category: 'NEONATAL CARE',
        bullets: [
            'NICU Care & Preterm Intensive Care Unit',
            'Specialized newborn life support & continuous monitoring',
            'Dedicated neonatal nursing and pediatric team',
        ],
    },
    {
        id: 4,
        title: 'Family Planning Services',
        subtitle: 'Reproductive Care',
        category: 'FAMILY WELFARE',
        bullets: [
            'Family Planning Services & comprehensive counseling',
            'Post-partum contraceptive advice & methods distribution',
            'Free contraceptive guidance & health education',
        ],
    },
    {
        id: 5,
        title: 'Immunisation',
        subtitle: 'Infant Vaccinations',
        category: 'IMMUNIZATION',
        bullets: [
            'Routine newborn & infant immunisation',
            'Essential vaccination schedule management',
            'Dedicated weekly immunization clinics',
        ],
    },
    {
        id: 6,
        title: 'Audiometry for Newborn',
        subtitle: 'Hearing Screening',
        category: 'AUDIOLOGY',
        bullets: [
            'Audiometry for new born infants',
            'Non-invasive Otoacoustic Emission (OAE) testing',
            'Early hearing defect detection and rehabilitation',
        ],
    },
    {
        id: 7,
        title: 'ICU Care & Ventilators',
        subtitle: 'Intensive Life Support',
        category: 'CRITICAL CARE',
        bullets: [
            'Availability of ICU Care with ventilators',
            '24/7 critical maternal life support monitoring',
            'Advanced hemodynamic support equipment',
        ],
    },
    {
        id: 8,
        title: 'Cancer Screening',
        subtitle: 'Early Prevention & Care',
        category: 'ONCOLOGY SCREENING',
        bullets: [
            'Cancer Screening (Mammogram & Colposcopy)',
            'Digital Mammography for early breast screening',
            'Colposcopy evaluation for cervical health detection',
        ],
    },
    {
        id: 9,
        title: 'Infertility Treatment (IUI)',
        subtitle: 'Reproductive Medicine',
        category: 'FERTILITY CARE',
        bullets: [
            'Infertility treatment - IUI services',
            'Intrauterine Insemination clinical procedures',
            'Comprehensive reproductive fertility evaluation',
        ],
    },
    {
        id: 10,
        title: 'Adolescent Clinic',
        subtitle: 'Youth Health',
        category: 'ADOLESCENT HEALTH',
        bullets: [
            'Adolescent Health Clinic guidance',
            'Pubertal health and nutrition support',
            'Anemia correction & psychological wellness support',
        ],
    },
    {
        id: 11,
        title: 'Post Menopausal Clinic',
        subtitle: 'Senior Women Wellness',
        category: 'MENOPAUSE CARE',
        bullets: [
            'Post Menopausal Health Clinic',
            'Hormonal replacement & bone health guidance',
            'Comprehensive senior women health screening',
        ],
    },
    {
        id: 12,
        title: 'Tumour Board Service',
        subtitle: 'Oncology Review',
        category: 'ONCOLOGY BOARD',
        bullets: [
            'Multidisciplinary Tumour Board Service',
            'Customized gynec-oncology case evaluation',
            'Specialized surgical & oncological care planning',
        ],
    },
    {
        id: 13,
        title: 'Preterm Clinic',
        subtitle: 'High-Risk Follow-Up',
        category: 'HIGH-RISK CARE',
        bullets: [
            'Preterm Clinic for premature baby follow-up',
            'High-risk infant growth & developmental tracking',
            'Specialized pediatric milestone follow-up care',
        ],
    },
    {
        id: 14,
        title: 'KMC (Kangaroo Mother Care)',
        subtitle: 'Thermal Care',
        category: 'NEONATAL CARE',
        bullets: [
            'KMC (Kangaroo Mother Care) unit',
            'Skin-to-skin thermal regulation for low birth weight infants',
            'Enhanced maternal bonding & exclusive breastfeeding support',
        ],
    },
    {
        id: 15,
        title: '24 hrs Lab & X-Ray',
        subtitle: 'Diagnostic Testing',
        category: 'DIAGNOSTICS',
        bullets: [
            '24 hrs Laboratory service and X ray imaging',
            'Emergency biochemistry & hematology testing',
            'Round-the-clock digital diagnostic X-ray imaging',
        ],
    },
    {
        id: 16,
        title: 'Ultrasound Services',
        subtitle: 'Gynaec & Obstetric Imaging',
        category: 'ULTRASONOGRAPHY',
        bullets: [
            'Ultrasound services for Gynaec and Obstetric cases',
            'High-resolution Doppler fetal anomaly scans',
            'Comprehensive pelvic & obstetric ultrasonography',
        ],
    },
    {
        id: 17,
        title: 'Blood Component Separation',
        subtitle: 'Blood Bank Unit',
        category: 'BLOOD BANK',
        bullets: [
            'Advanced Blood Component Separation',
            'PRBC, FFP & Platelet component processing',
            '24/7 emergency blood bank supply for CEMONC',
        ],
    },
    {
        id: 18,
        title: 'JSSK Scheme',
        subtitle: 'Janani Shishu Suraksha',
        category: 'GOVT SCHEME',
        bullets: [
            'JSSK (Janani Shishu Suraksha Karyakram)',
            '100% free maternal care and delivery entitlements',
            'Free emergency transport & nutritious diet benefits',
        ],
    },
    {
        id: 19,
        title: 'Mentoring Chennai Corp',
        subtitle: 'Public Health (Zone 1-5)',
        category: 'PUBLIC HEALTH',
        bullets: [
            'Mentoring of Chennai Corporation Zone 1-5',
            'Clinical quality audit & healthcare staff mentoring',
            'Zone 1-5 maternal referral pathway management',
        ],
    },
    {
        id: 20,
        title: 'Availability of Special Ward',
        subtitle: 'Inpatient Care',
        category: 'INPATIENT CARE',
        bullets: [
            'Availability of Special Ward for inpatient care',
            'Private post-operative & recovery rooms',
            'Dedicated maternal & nursing attention',
        ],
    },
];

const ServicesPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const hasIdParam = queryParams.has('id');
    const selectedId = hasIdParam ? parseInt(queryParams.get('id'), 10) : null;

    const serviceRefs = useRef({});

    useEffect(() => {
        window.scrollTo(0, 0);
        if (hasIdParam && selectedId && serviceRefs.current[selectedId]) {
            setTimeout(() => {
                serviceRefs.current[selectedId]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    }, [location.search]);

    return (
        <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
            {/* Top Fixed Header Navigation */}
            <Navbar />

            {/* Main Container Spaced below Fixed Navbar */}
            <Box sx={{ pt: { xs: 7, md: 8 } }}>
                {/* Page Hero Header Banner - Compact Sleek Height */}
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
                            backgroundImage: `url(${SERVICES_HERO_BG})`,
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
                            SPECIALITIES  & FACILITIES PROVIDED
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
                                Specialities Provided Services
                            </Box>
                        </Typography>
                    </Container>
                </Box>

                {/* Services Showcase List with Alternating Side Picture Layout */}
                <Container maxWidth={false} disableGutters sx={{ pt: { xs: 2, md: 2.5 }, pb: { xs: 5, md: 8 }, px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
                    <Stack spacing={{ xs: 6, md: 8 }}>
                        {servicesDetailsData.map((service, index) => {
                            const isEven = index % 2 === 0;
                            const isTargeted = service.id === selectedId;

                            return (
                                <Box
                                    key={service.id}
                                    ref={(el) => (serviceRefs.current[service.id] = el)}
                                    sx={{
                                        py: { xs: 3, md: 5 },
                                        width: '100%',
                                        borderBottom: index < servicesDetailsData.length - 1 ? '1px solid rgba(0, 0, 0, 0.08)' : 'none',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            flexDirection: {
                                                xs: 'column',
                                                md: isEven ? 'row' : 'row-reverse',
                                            },
                                            alignItems: 'center',
                                            gap: { xs: 3, md: 5 },
                                            width: '100%',
                                        }}
                                    >
                                        {/* Column 1: Service Details & Under Development Notice */}
                                        <Box sx={{ flex: 1, width: '100%' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5, flexWrap: 'wrap' }}>
                                                <Chip
                                                    label={service.category}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: '#FDF0F7',
                                                        color: '#ED018F',
                                                        fontWeight: 800,
                                                        fontSize: '0.725rem',
                                                        letterSpacing: '0.04em',
                                                        borderRadius: '6px',
                                                    }}
                                                />
                                                <Chip
                                                    label={service.subtitle}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: '#E0F7FA',
                                                        color: '#00838F',
                                                        fontWeight: 700,
                                                        fontSize: '0.725rem',
                                                        borderRadius: '6px',
                                                    }}
                                                />
                                            </Box>

                                            {/* Main Service Title */}
                                            <Typography
                                                variant="h3"
                                                sx={{
                                                    fontFamily: '"Times New Roman", Times, serif',
                                                    fontWeight: 800,
                                                    fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.1rem' },
                                                    color: '#1F2A44',
                                                    lineHeight: 1.25,
                                                    mb: 2,
                                                }}
                                            >
                                                {service.title}
                                            </Typography>

                                            {/* Service Highlights / Bullet Points */}
                                            <Box sx={{ mb: 3 }}>
                                                {service.bullets.map((bullet, i) => (
                                                    <Typography
                                                        key={i}
                                                        variant="body1"
                                                        sx={{
                                                            fontSize: { xs: '0.875rem', sm: '0.95rem' },
                                                            color: '#475569',
                                                            lineHeight: 1.6,
                                                            mb: 1,
                                                            display: 'flex',
                                                            alignItems: 'flex-start',
                                                            gap: 1,
                                                        }}
                                                    >
                                                        <Box component="span" sx={{ color: '#ED018F', fontWeight: 800, fontSize: '1rem', lineHeight: 1 }}>
                                                            •
                                                        </Box>
                                                        {bullet}
                                                    </Typography>
                                                ))}
                                            </Box>

                                            <Divider sx={{ my: 2.5, borderColor: 'rgba(0,0,0,0.06)' }} />

                                            {/* UNDER DEVELOPMENT Notice Box */}
                                            <Box
                                                sx={{
                                                    p: 2,
                                                    borderRadius: '12px',
                                                    backgroundColor: '#FFF8E1',
                                                    border: '1.5px dashed #FFB300',
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: 1.5,
                                                }}
                                            >
                                                <EngineeringIcon sx={{ color: '#F57F17', fontSize: 24, mt: 0.2, flexShrink: 0 }} />
                                                <Box>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#E65100', fontSize: '0.85rem', mb: 0.4 }}>
                                                        SERVICE DETAILS UNDER DEVELOPMENT
                                                    </Typography>
                                                    <Typography variant="body2" sx={{ color: '#5D4037', fontSize: '0.8rem', lineHeight: 1.5 }}>
                                                        Detailed clinical protocols, operational guidelines, and specialized medical equipment specifications for this service unit are currently under development and will be updated shortly.
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Box>

                                        {/* Column 2: Side Infographic Image matching service heading (Stable, uncropped contain fit) */}
                                        <Box
                                            sx={{
                                                flex: { xs: '1 1 100%', md: '0 0 48%' },
                                                width: { xs: '100%', md: '48%' },
                                                display: 'flex',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    position: 'relative',
                                                    width: '100%',
                                                    borderRadius: '16px',
                                                    overflow: 'hidden',
                                                    border: '1.5px solid rgba(192, 41, 143, 0.2)',
                                                    boxShadow: '0 6px 24px rgba(61, 24, 86, 0.06)',
                                                    backgroundColor: '#FFFFFF',
                                                    p: 1,
                                                }}
                                            >
                                                <Box
                                                    component="img"
                                                    src={getServiceImage(service.title)}
                                                    alt={`${service.title} Infographic Poster`}
                                                    sx={{
                                                        width: '100%',
                                                        height: 'auto',
                                                        maxHeight: { xs: 380, sm: 480, md: 540 },
                                                        objectFit: 'contain',
                                                        display: 'block',
                                                        borderRadius: '10px',
                                                        backgroundColor: '#FFFFFF',
                                                    }}
                                                />
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                            );
                        })}
                    </Stack>
                </Container>
            </Box>

            {/* Common Bottom Footer */}
            <Footer />
        </Box>
    );
};

export default ServicesPage;
