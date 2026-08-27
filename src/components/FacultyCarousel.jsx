// =================================================================================
// FACULTY & PROFESSORS CAROUSEL COMPONENT (src/components/FacultyCarousel.jsx):
// Renders the interactive faculty carousel cards and popup detail modal.
// Photos are loaded automatically from `src/assets/PROFESSORS/` directory!
// To edit any doctor's name, role, qualification, department, or summary biography,
// update the `facultyData` array list below!
// =================================================================================
import React, { useState, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  IconButton,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Dialog,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import CloseIcon from '@mui/icons-material/Close';

// Dynamic import helper: Loads doctor photos from src/assets/PROFESSORS by keyword match
const profImages = import.meta.glob('../assets/PROFESSORS/*', { eager: true, import: 'default' });

const getProfImg = (keyword) => {
  const matchKey = Object.keys(profImages).find((p) =>
    p.toUpperCase().includes(keyword.toUpperCase())
  );
  return matchKey ? profImages[matchKey] : '';
};

// =================================================================================
// 30 FACULTY MEMBERS DATA ARRAY:
// Edit doctor details (name, role, qualification, department, summary biography)
// =================================================================================
const facultyData = [
  // Superintendent
  {
    name: 'Dr. Shanthi K',
    role: 'Superintendent',
    qualification: 'MD (OG), DNB (O&G), DCH',
    department: 'Administration & Obstetrics & Gynaecology',
    summary: 'Dr. Shanthi K serves as the Superintendent of Govt RSRM Lying-in Hospital. With distinguished clinical expertise in Obstetrics & Gynaecology and Paediatric Care, she leads hospital administration, infrastructure expansion (including the 810-bed CEMONC facility), and clinical operations, continuing the hospital\'s 146-year legacy of excellence in maternity care.',
    img: getProfImg('SHANTHI'),
  },
  // Professors
  {
    name: 'Dr. Abiramavalli',
    role: 'Professor',
    qualification: 'MD (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Senior Professor specializing in maternal-fetal medicine, high-risk obstetrics, and operative gynaecology. Plays a pivotal role in post-graduate medical education and managing emergency CEMONC obstetric units at Govt RSRM Hospital.',
    img: getProfImg('ABIRAMAVALLI'),
  },
  {
    name: 'Dr. Prabha',
    role: 'Professor',
    qualification: 'MD (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Professor with extensive experience in reproductive healthcare, antenatal care, and laparoscopic surgical procedures. Actively involved in clinical research and maternal mortality reduction initiatives.',
    img: getProfImg('PRABHA'),
  },
  {
    name: 'Dr. Priyadarsene',
    role: 'Professor',
    qualification: 'MD, DGO',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Experienced Professor dedicated to comprehensive women\'s healthcare, family welfare services, emergency obstetrics, and academic mentorship for post-graduate residents.',
    img: getProfImg('PRIYADARSENE'),
  },
  {
    name: 'Dr. Vilvapriya',
    role: 'Professor',
    qualification: 'MD (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Professor specializing in maternal health, high-risk labour room management, and surgical obstetrics, fostering clinical research and medical education.',
    img: getProfImg('VILVAPRIYA'),
  },
  {
    name: 'Dr. Vinitha Padmini Mary',
    role: 'Professor',
    qualification: 'MD (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Senior Professor in Obstetrics & Gynaecology with clinical focus on maternal welfare, post-partum care, and specialized clinical training for assistant surgeons.',
    img: getProfImg('VINITHA'),
  },
  // Associate Professors
  {
    name: 'Dr. Priya M',
    role: 'Associate Professor of Radiology',
    qualification: 'MDRD, FRCR',
    department: 'Department of Radiology & Imaging',
    summary: 'Associate Professor of Radiology specializing in obstetric sonography, anomaly scans, mammography, and advanced diagnostic imaging for high-risk maternal and fetal conditions.',
    img: getProfImg('PRIYA. M'),
  },
  {
    name: 'Dr. Punitha Meenakshi',
    role: 'Associate Professor',
    qualification: 'MD (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Associate Professor focused on inpatient care, CEMONC emergency services, labor ward supervision, and academic training for resident doctors.',
    img: getProfImg('PUNITHA'),
  },
  {
    name: 'Dr. Rajasekaran',
    role: 'Associate Professor of Microbiology',
    qualification: 'D.Ortho, MD',
    department: 'Department of Microbiology & Infection Control',
    summary: 'Associate Professor leading hospital infection control protocols, microbiological diagnostics, and blood bank component separation unit operations at RSRM Hospital.',
    img: getProfImg('RAJASEKARAN'),
  },
  {
    name: 'Dr. Selvakumar',
    role: 'Associate Professor of Paediatrics',
    qualification: 'MD (Paediatrics)',
    department: 'Department of Paediatrics & Neonatology',
    summary: 'Associate Professor of Paediatrics managing the NICU (Neonatal Intensive Care Unit) and pre-term care ward, providing specialized care for newborn infants.',
    img: getProfImg('SELVAKUMAR'),
  },
  {
    name: 'Dr. Vijayalakshmi',
    role: 'Associate Professor',
    qualification: 'MD (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Associate Professor specializing in gynaecological diagnostics, post-natal care, family welfare programs, and clinical supervision.',
    img: getProfImg('VIJAYALAKSHMI'),
  },
  // Assistant Professors
  {
    name: 'Dr. Anandhaselvi',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor delivering round-the-clock emergency obstetric care, labour management, and antenatal clinical consultations at RSRM Hospital.',
    img: getProfImg('ANANDHASELVI'),
  },
  {
    name: 'Dr. Anandhavalli',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor specializing in maternal welfare, CEMONC emergency duties, and clinical education for medical interns.',
    img: getProfImg('ANANDHAVALLI'),
  },
  {
    name: 'Dr. Bharathy',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor involved in high-risk pregnancy clinics, operative obstetrics, and post-natal inpatient care.',
    img: getProfImg('BHARATHY'),
  },
  {
    name: 'Dr. Dheepikkha',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor active in emergency triage, maternal delivery operations, and teaching post-graduate medical scholars.',
    img: getProfImg('DHEEPIKKHA'),
  },
  {
    name: 'Dr. Gayathri Devi',
    role: 'Assistant Professor',
    qualification: 'DGO, MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor specializing in gynaecological outpatient clinics, laparoscopic diagnostic procedures, and maternal health monitoring.',
    img: getProfImg('GAYATHRI'),
  },
  {
    name: 'Dr. Ignatius Joeal Deepthy',
    role: 'Assistant Professor of Paediatrics',
    qualification: 'MD (Paed)',
    department: 'Department of Paediatrics & Neonatology',
    summary: 'Assistant Professor of Paediatrics providing critical neonatal resuscitation, NICU care, and newborn screening services.',
    img: getProfImg('IGNATIUS'),
  },
  {
    name: 'Dr. Kiruthiga',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor providing comprehensive antenatal, intra-partum, and emergency obstetric management.',
    img: getProfImg('KIRUTHIGA'),
  },
  {
    name: 'Dr. M. Deepika',
    role: 'Assistant Professor',
    qualification: 'DGO, MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor focused on maternal welfare clinics, family planning services, and inpatient obstetric care.',
    img: getProfImg('M. DEEPIKA'),
  },
  {
    name: 'Dr. Mythra Bhavini',
    role: 'Assistant Professor',
    qualification: 'MS (OG), DNB (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor with expertise in high-risk obstetrics, clinical research, and post-graduate resident training.',
    img: getProfImg('MYTHRA'),
  },
  {
    name: 'Dr. Nandini',
    role: 'Assistant Professor',
    qualification: 'DGO, MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor providing specialized antenatal care, delivery services, and reproductive healthcare counselling.',
    img: getProfImg('NANDINI'),
  },
  {
    name: 'Dr. Nevetha',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor engaged in 24/7 CEMONC emergency services, labour ward management, and resident guidance.',
    img: getProfImg('NEVETHA'),
  },
  {
    name: 'Dr. Ponshankar',
    role: 'Assistant Professor of Radiology',
    qualification: 'MDRD',
    department: 'Department of Radiology & Imaging',
    summary: 'Assistant Professor of Radiology handling ultrasonography, fetal growth monitoring, and emergency radiodiagnostics.',
    img: getProfImg('PONSHANKAR'),
  },
  {
    name: 'Dr. Prathima',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor delivering high-risk maternal care, operative deliveries, and outpatient clinical services.',
    img: getProfImg('PRATHIMA'),
  },
  {
    name: 'Dr. Rizwana Taj',
    role: 'Assistant Professor',
    qualification: 'MD (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor dedicated to maternal health programs, emergency obstetrics, and inpatient ward administration.',
    img: getProfImg('RIZWANA'),
  },
  {
    name: 'Dr. Sowkanthika',
    role: 'Assistant Professor',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Assistant Professor providing comprehensive antenatal consultation, labor management, and resident academic supervision.',
    img: getProfImg('SOWKANTHIKA'),
  },
  // Senior Residents
  {
    name: 'Dr. Abinaya',
    role: 'Senior Resident',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Senior Resident managing round-the-clock emergency labour ward, post-operative recovery, and inpatient care.',
    img: getProfImg('ABINAYA'),
  },
  {
    name: 'Dr. Manoj',
    role: 'Senior Resident in Paediatrics',
    qualification: 'DCH, DNB (Paed)',
    department: 'Department of Paediatrics & Neonatology',
    summary: 'Senior Resident in Paediatrics dedicated to neonatal care, infant immunization, and emergency paediatric triage.',
    img: getProfImg('MANOJ'),
  },
  {
    name: 'Dr. Srinidhi',
    role: 'Senior Resident',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Senior Resident providing emergency obstetric care, antenatal screening, and surgical assistance in CEMONC units.',
    img: getProfImg('SRINIDHI'),
  },
  {
    name: 'Dr. Sukanya',
    role: 'Senior Resident',
    qualification: 'MS (OG)',
    department: 'Department of Obstetrics & Gynaecology',
    summary: 'Senior Resident supporting round-the-clock delivery services, post-natal patient monitoring, and medical documentation.',
    img: getProfImg('SUKANYA'),
  },
];

const FacultyCarousel = () => {
  const scrollRef = useRef(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const scrollTo = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'next' ? 400 : -400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="faculty"
      sx={{
        pt: { xs: 2, md: 3 },
        pb: { xs: 6, md: 9 },
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            mb: { xs: 4, md: 6 },
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{
                color: '#C0298F',
                fontWeight: 800,
                letterSpacing: '0.18em',
                fontSize: { xs: '0.85rem', sm: '0.95rem' },
                display: 'block',
                mb: 0.8,
              }}
            >
              OUR FACULTY
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 800,
                fontSize: { xs: '1.8rem', sm: '2.4rem', md: '2.8rem' },
                color: '#1F2A44',
              }}
            >
              Experienced. Dedicated. Inspired.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} alignItems="center">
            <IconButton
              onClick={() => scrollTo('prev')}
              aria-label="Previous faculty"
              sx={{
                border: '2px solid rgba(192, 41, 143, 0.25)',
                color: '#3D1856',
                width: 44,
                height: 44,
                boxShadow: '0 4px 14px rgba(61, 24, 86, 0.08)',
                '&:hover': { backgroundColor: '#C0298F', color: '#FFFFFF', borderColor: '#C0298F' },
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              onClick={() => scrollTo('next')}
              aria-label="Next faculty"
              sx={{
                border: '2px solid rgba(192, 41, 143, 0.25)',
                color: '#3D1856',
                width: 44,
                height: 44,
                boxShadow: '0 4px 14px rgba(61, 24, 86, 0.08)',
                '&:hover': { backgroundColor: '#C0298F', color: '#FFFFFF', borderColor: '#C0298F' },
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </Stack>
        </Box>

        {/* Faculty Cards Carousel Track */}
        <Box
          ref={scrollRef}
          sx={{
            display: 'flex',
            gap: { xs: 2, sm: 2.5, md: 3 },
            overflowX: 'auto',
            scrollBehavior: 'smooth',
            py: 2,
            px: 0.5,
            msOverflowStyle: 'none',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {facultyData.map((doc, idx) => (
            <Card
              key={`${doc.name}-${idx}`}
              elevation={0}
              sx={{
                flex: '0 0 auto',
                width: { xs: 230, sm: 250, md: 260 },
                position: 'relative',
                borderRadius: '24px',
                boxShadow: '0 8px 24px rgba(61, 24, 86, 0.06)',
                border: '1px solid rgba(61, 24, 86, 0.1)',
                backgroundColor: '#FFFFFF',
                overflow: 'hidden',
                transition: 'all 0.35s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 16px 36px rgba(61, 24, 86, 0.14)',
                  borderColor: '#C0298F',
                },
              }}
            >
              {/* Doctor Photo Frame */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: 280,
                  backgroundColor: '#F8F6FA',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
                onClick={() => setSelectedFaculty(doc)}
              >
                <CardMedia
                  component="img"
                  height="280"
                  image={doc.img}
                  alt={doc.name}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    transition: 'transform 0.4s ease',
                    '&:hover': {
                      transform: 'scale(1.04)',
                    },
                  }}
                />
              </Box>

              {/* Faculty Info */}
              <CardContent sx={{ p: 2.2, pb: 2.5, position: 'relative', minHeight: 90 }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    fontSize: '0.95rem',
                    color: '#C0298F',
                    lineHeight: 1.25,
                    mb: 0.4,
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelectedFaculty(doc)}
                >
                  {doc.name}
                </Typography>

                {/* Full Designation & Department Name */}
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.785rem',
                    color: '#1F2A44',
                    lineHeight: 1.35,
                    mb: 0.4,
                  }}
                >
                  {doc.role}
                </Typography>

                {/* Medical Qualification */}
                <Typography
                  variant="caption"
                  sx={{
                    color: '#5C5A66',
                    fontSize: '0.725rem',
                    fontWeight: 600,
                    display: 'block',
                  }}
                >
                  {doc.qualification}
                </Typography>

                {/* Zoom Icon Button Bottom Right */}
                <IconButton
                  size="small"
                  onClick={() => setSelectedFaculty(doc)}
                  sx={{
                    position: 'absolute',
                    right: 10,
                    bottom: 10,
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    backgroundColor: '#FAFAFC',
                    border: '1px solid rgba(61, 24, 86, 0.18)',
                    color: '#3D1856',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#C0298F',
                      color: '#FFFFFF',
                      borderColor: '#C0298F',
                    },
                  }}
                >
                  <ZoomInIcon fontSize="small" />
                </IconButton>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Modal Dialog for Full Faculty Details */}
        <Dialog
          open={Boolean(selectedFaculty)}
          onClose={() => setSelectedFaculty(null)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: { xs: '24px', sm: '28px' },
              p: { xs: 3, sm: 4, md: 4.5 },
              backgroundColor: '#FFFFFF',
              boxShadow: '0 25px 60px rgba(31, 42, 68, 0.22)',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto',
              m: { xs: 2, sm: 3 },
            },
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={() => setSelectedFaculty(null)}
            aria-label="Close dialog"
            sx={{
              position: 'absolute',
              top: { xs: 12, sm: 16 },
              right: { xs: 12, sm: 16 },
              color: '#334155',
              backgroundColor: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(6px)',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
              transition: 'all 0.2s ease',
              '&:hover': { backgroundColor: '#ED018F', color: '#FFFFFF' },
              zIndex: 20,
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>

          {selectedFaculty && (
            <Box sx={{ width: '100%', pt: { xs: 0.5, sm: 0 }, boxSizing: 'border-box' }}>
              {/* Top Section: Photo on Left, Details on Right */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 2.5, sm: 3.5, md: 4.5 },
                  alignItems: { xs: 'center', sm: 'flex-start' },
                  mt: { xs: 1, sm: 1.5 },
                  px: { xs: 2, sm: 3, md: 3.5 },
                  pt: { xs: 1.5, sm: 2 },
                  mb: 2.5,
                  pb: 2.5,
                  borderBottom: '1px solid #E2E8F0',
                }}
              >
                {/* Top Left: Doctor Photo */}
                <Box
                  sx={{
                    width: { xs: 160, sm: 190, md: 210 },
                    height: { xs: 200, sm: 240, md: 250 },
                    borderRadius: '16px',
                    overflow: 'hidden',
                    flexShrink: 0,
                    boxShadow: '0 8px 24px rgba(61, 24, 86, 0.12)',
                    border: '2px solid rgba(237, 1, 143, 0.15)',
                    backgroundColor: '#FAFAFC',
                    mx: { xs: 'auto', sm: 0 },
                    mt: { xs: 0.5, sm: 0 },
                  }}
                >
                  <Box
                    component="img"
                    src={selectedFaculty.img}
                    alt={selectedFaculty.name}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      display: 'block',
                    }}
                  />
                </Box>

                {/* Top Right: Doctor Details */}
                <Box sx={{ flex: 1, pl: { sm: 1.5, md: 2 }, pr: { sm: 3 }, textAlign: { xs: 'center', sm: 'left' }, width: '100%' }}>
                  <Box sx={{ display: 'inline-block', mb: 0.8 }}>
                    <Typography
                      variant="overline"
                      sx={{
                        backgroundColor: '#FDF0F7',
                        color: '#ED018F',
                        fontWeight: 800,
                        fontSize: { xs: '0.675rem', sm: '0.725rem' },
                        letterSpacing: '0.06em',
                        px: 1.4,
                        py: 0.4,
                        borderRadius: '20px',
                        display: 'inline-block',
                      }}
                    >
                      {selectedFaculty.role}
                    </Typography>
                  </Box>

                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: '"Times New Roman", Times, serif',
                      fontWeight: 800,
                      color: '#1F2A44',
                      fontSize: { xs: '1.25rem', sm: '1.6rem', md: '1.85rem' },
                      lineHeight: 1.25,
                      mb: 0.6,
                    }}
                  >
                    {selectedFaculty.name}
                  </Typography>

                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: '#ED018F',
                      fontWeight: 700,
                      fontSize: { xs: '0.85rem', sm: '0.9rem' },
                      mb: 1,
                    }}
                  >
                    {selectedFaculty.department || 'Department of Obstetrics & Gynaecology'}
                  </Typography>

                  {/* Qualification */}
                  <Box sx={{ mb: 1.2 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#334155',
                        fontSize: { xs: '0.75rem', sm: '0.785rem' },
                        fontWeight: 700,
                        backgroundColor: '#F1F5F9',
                        px: 1.4,
                        py: 0.5,
                        borderRadius: '10px',
                        display: 'inline-block',
                        border: '1px solid #E2E8F0',
                      }}
                    >
                      🎓 Qualification: {selectedFaculty.qualification}
                    </Typography>
                  </Box>

                  {/* Hospital Affiliation Tag */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#64748B',
                      fontSize: { xs: '0.775rem', sm: '0.825rem' },
                      fontWeight: 500,
                      lineHeight: 1.4,
                      wordBreak: 'break-word',
                    }}
                  >
                    🏥 Govt RSRM Lying-in Hospital, Royapuram, Chennai — {selectedFaculty.department || 'Department of Obstetrics & Gynaecology'}
                  </Typography>
                </Box>
              </Box>

              {/* Bottom Section: Summary / Biography */}
              <Box
                sx={{
                  mt: 2.5,
                  px: { xs: 2, sm: 3, md: 3.5 },
                  py: { xs: 1.5, sm: 2 },
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    color: '#ED018F',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    fontSize: { xs: '0.75rem', sm: '0.825rem' },
                    display: 'block',
                    mb: 1,
                    lineHeight: 1.3,
                  }}
                >
                  PROFESSIONAL SUMMARY & CLINICAL PROFILE
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: '#334155',
                    fontSize: { xs: '0.85rem', sm: '0.925rem' },
                    lineHeight: 1.75,
                    textAlign: 'left',
                  }}
                >
                  {selectedFaculty.summary}
                </Typography>
              </Box>
            </Box>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default FacultyCarousel;
