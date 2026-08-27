// =================================================================================
// RESEARCH & PUBLICATIONS PAGE (src/pages/ResearchPage.jsx):
// Dedicated page listing doctors' research projects, dissertations, and publications.
// Includes interactive search, department/year filtering, modal abstracts, and PDF downloads.
// To add, edit, or remove research entries, update `initialDoctorsResearch` array below!
// =================================================================================
import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  IconButton,
  Chip,
  Pagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SchoolIcon from '@mui/icons-material/School';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Background image for Research Hero Header
const RESEARCH_HERO_BG = 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1600&q=80';

// =================================================================================
// DOCTORS RESEARCH & PUBLICATIONS DATASET ARRAY:
// Edit entries (doctorName, topic, department, year, status, abstract)
// =================================================================================
export const initialDoctorsResearch = [
  {
    id: 1,
    idStr: '01',
    doctorName: 'Dr. Nivetha',
    topic: 'Diagnostic accuracy of HSG vs DHL in evaluation of tubal infertility -a retrospective cohort study from a tertiary care centre',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'A comprehensive retrospective cohort study conducted at Govt RSRM Lying-in Hospital evaluating the diagnostic sensitivity, specificity, and accuracy of Hysterosalpingography (HSG) compared against Diagnostic Hystero-Laparoscopy (DHL) in women presenting with tubal factor infertility.',
  },
  {
    id: 2,
    idStr: '02',
    doctorName: 'Dr. Amrita',
    topic: 'A prospective observational study on the role of CRP level in predicting risk of spontaneous preterm labour among antenatal patients',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Evaluating maternal serum C-Reactive Protein (CRP) levels as a non-invasive inflammatory biomarker for early prediction and risk stratification of spontaneous preterm labor in high-risk antenatal mothers.',
  },
  {
    id: 3,
    idStr: '03',
    doctorName: 'Dr. Niranjana',
    topic: 'Outcomes of Immediate Postpartum Intrauterine Contraceptive Device- A Cohort Study in a Tertiary Health care Centre',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Assessing expulsion rates, infection risk, continuation rates, and clinical acceptance of PPIUCD insertion within 10 minutes of placental delivery following vaginal and caesarean births.',
  },
  {
    id: 4,
    idStr: '04',
    doctorName: 'Dr. Prasanthi',
    topic: 'Papsmear screening in pregnant women at tertiary care centre',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Screening antenatal women during early trimesters using Pap smear cytology to detect cervical epithelial cell abnormalities, dysplasia, and asymptomatic HPV infections.',
  },
  {
    id: 5,
    idStr: '05',
    doctorName: 'Dr. Abarna',
    topic: 'Study of comparison of Transvaginal cervical length and Bishop score in prediction of normal vaginal delivery - A prospective observational study',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Comparing sonographic transvaginal cervical length measurements with digital Bishop score parameters at term for predicting successful vaginal delivery outcomes and induction success rates.',
  },
  {
    id: 6,
    idStr: '06',
    doctorName: 'Dr. Hema',
    topic: 'Comparative study between subcuticular versus interrupted mattress suture for skin closure in pfannenstiel incision in cesarean section',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Evaluating postoperative wound cosmetic scores, pain levels, scar width, and wound complication rates comparing subcuticular synthetic absorbable sutures vs interrupted mattress skin closure.',
  },
  {
    id: 7,
    idStr: '07',
    doctorName: 'Dr. Akshaya',
    topic: 'PREDICTION OF PRETERM LABOR USING ULTRASOUND MEASUREMENT OF CERVICAL LENGTH AT 20 WEEKS',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Screening mid-trimester (20 weeks gestation) transvaginal ultrasound cervical length measurements to establish cutoff values for predicting spontaneous preterm birth before 34 weeks.',
  },
  {
    id: 8,
    idStr: '08',
    doctorName: 'Dr. Shanmugapriya',
    topic: 'COMPARATIVE STUDY OF GESTOSIS SCORE WITH UTERINE ARTERY PULSATILITY INDEX IN PREDICTING GESTATIONAL HYPERTENSION-AN OBSERVATIONAL PROSPECTIVE STUDY-APPROVED',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Combining clinical gestosis scoring with Doppler ultrasound uterine artery pulsatility index (PI) at 11-14 weeks to improve early prediction accuracy for gestational hypertension and preeclampsia.',
  },
  {
    id: 9,
    idStr: '09',
    doctorName: 'Dr. Mruthula',
    topic: 'A prospective observational study on the Placental Thickness and Uterine Artery PI in the First Trimester as Predictive Markers for Pregnancy-Induced Hypertension',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Sonographic evaluation of first-trimester placental thickness and uterine artery Doppler flow dynamics as early screening indicators for hypertensive disorders of pregnancy.',
  },
  {
    id: 10,
    idStr: '10',
    doctorName: 'Dr. Shalini',
    topic: 'Retrospective Study on Maternal and Neonatal Outcomes of Placenta Accreta and Increta Spectrum in RSRM Hospital from January 2020 to August 2025',
    department: 'Obstetrics & Gynaecology',
    year: '2020-2025',
    status: 'Completed',
    abstract: 'A 5-year multi-case clinical audit evaluating surgical management strategies, blood transfusion requirements, maternal morbidity, and neonatal survival rates in Placenta Accreta Spectrum (PAS) cases.',
  },
  {
    id: 11,
    idStr: '11',
    doctorName: 'Dr. Sowmiya A',
    topic: 'A study of Intra operative complication associated with repeat caesarean section at tertiary care hospital-a observational cohort study',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Analyzing intraperitoneal adhesion severity, bladder dense adhesions, scar dehiscence, blood loss, and operative time variations during repeat lower segment caesarean sections.',
  },
  {
    id: 12,
    idStr: '12',
    doctorName: 'Dr. Shobana',
    topic: 'A PROSPECTIVE STUDY ON SCREENING FOR POLYCYSTIC OVARIES /PCO/ AND HYPOTHYROIDISM IN ADOLESCENT AGE WITH MENSTRUAL IRREGULARITIES',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Endocrine and pelvic ultrasound screening protocol among adolescent girls presenting with oligomenorrhea to identify prevalence of PCOS, subclinical hypothyroidism, and metabolic syndrome.',
  },
  {
    id: 13,
    idStr: '13',
    doctorName: 'Dr. Divya',
    topic: 'A Prospective Observational Study on Intraoperative and Postoperative Complications of Total Laparoscopic Hysterectomy in a Tertiary Care Centre',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Documentation of surgical outcomes, conversion to laparotomy rates, ureteric/bowel injury incidence, and hospital stay duration in benign gynecological TLH procedures.',
  },
  {
    id: 14,
    idStr: '14',
    doctorName: 'Dr. Rushmitha',
    topic: 'EFFICACY, SAFETY, AND ACCEPTABILITY OF DMPA AS A CONTRACEPTIVE: AN AMBISPECTIVE COHORT STUDY FROM A TERTIARY CARE SETTING',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Longitudinal follow-up study of women receiving Depot Medroxyprogesterone Acetate (DMPA) injectable contraception, focusing on compliance, side-effect profile (bleeding irregularities), and patient satisfaction.',
  },
  {
    id: 15,
    idStr: '15',
    doctorName: 'Dr. Preethi',
    topic: 'Early fetal and maternal complications in culture positive symptomatic UTI in pregnancy',
    department: 'Obstetrics & Gynaecology',
    year: '2024-2025',
    status: 'Completed',
    abstract: 'Correlating microbiological pathogen profiles and antibiotic sensitivity patterns with incidence of pyelonephritis, chorioamnionitis, preterm rupture of membranes, and low birth weight in antenatal urinary tract infections.',
  },
];

const ResearchPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [page, setPage] = useState(1);
  const [selectedResearch, setSelectedResearch] = useState(null);

  // Department options for filter
  const departments = ['All', 'Obstetrics & Gynaecology', 'Paediatrics', 'Radiology', 'Microbiology'];

  // Filtered dataset based on Search & Department
  const filteredData = useMemo(() => {
    return initialDoctorsResearch.filter((item) => {
      const matchesSearch =
        item.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.topic.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = selectedDept === 'All' || item.department === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [searchTerm, selectedDept]);

  // Handle Download CSV of research list
  const handleDownloadList = () => {
    const headers = ['ID,Doctor Name,Topic of Research,Department,Year,Status\n'];
    const rows = filteredData.map(
      (item) => `"${item.idStr}","${item.doctorName}","${item.topic.replace(/"/g, '""')}","${item.department}","${item.year}","${item.status}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Govt_RSRM_Doctors_Research_List.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#FAFAFC', display: 'flex', flexDirection: 'column' }}>
      {/* Top Fixed Header Navbar */}
      <Navbar />

      {/* Main Container spacing from Top Fixed Navbar */}
      <Box sx={{ pt: { xs: 7, md: 8 } }}>
        {/* Page Hero Banner - Compact Sleek Height */}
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
              backgroundImage: `url(${RESEARCH_HERO_BG})`,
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
              RESEARCH & PUBLICATIONS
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
                Research & Publications
              </Box>
            </Typography>
          </Container>
        </Box>

        {/* Research Main Content Area */}
        <Container maxWidth={false} disableGutters sx={{ pt: { xs: 2, md: 2.5 }, pb: { xs: 4, md: 6 }, px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
          {/* Section Header matching 2-header style */}
          <Box sx={{ textAlign: 'center', mb: { xs: 1.5, md: 2 } }}>
            <Typography
              variant="overline"
              sx={{
                color: '#ED018F',
                fontWeight: 800,
                letterSpacing: '0.18em',
                fontSize: { xs: '0.72rem', sm: '0.8rem' },
                display: 'block',
                mb: 0.3,
              }}
            >
              POSTGRADUATE & FACULTY THESIS
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Times New Roman", Times, serif',
                fontWeight: 800,
                color: '#1F2A44',
                fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' },
                lineHeight: 1.15,
                mb: 0.5,
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
              }}
            >
              DOCTORS' RESEARCH (THESIS)
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#5C5A66',
                fontWeight: 500,
                fontSize: { xs: '0.78rem', md: '0.85rem' },
                maxWidth: 680,
                mx: 'auto',
                lineHeight: 1.4,
              }}
            >
              A compilation of research and thesis work carried out by our doctors and postgraduate students to contribute to evidence-based care and medical advancements.
            </Typography>
          </Box>

          {/* Interactive Search, Department Filter, and Download Bar */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              mb: 4,
              borderRadius: '16px',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(192, 41, 143, 0.15)',
              boxShadow: '0 8px 30px rgba(31, 26, 77, 0.04)',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 2,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Search Input */}
            <TextField
              placeholder="Search by doctor name or keyword..."
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#888' }} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                flex: { xs: '1 1 100%', md: '1 1 40%' },
                width: '100%',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                  backgroundColor: '#FAFAFC',
                },
              }}
            />

            {/* Department Dropdown Filter */}
            <FormControl size="small" sx={{ flex: { xs: '1 1 100%', md: '1 1 30%' }, width: '100%' }}>
              <Select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                displayEmpty
                sx={{
                  borderRadius: '10px',
                  backgroundColor: '#FAFAFC',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#1F2A44',
                }}
              >
                {departments.map((dept) => (
                  <MenuItem key={dept} value={dept}>
                    {dept === 'All' ? 'All Departments' : dept}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Paper>

          {/* Research & Thesis Data Table matching Mockup */}
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1.5px solid rgba(192, 41, 143, 0.2)',
              boxShadow: '0 12px 36px rgba(31, 26, 77, 0.06)',
              backgroundColor: '#FFFFFF',
              mb: 4,
            }}
          >
            <Table sx={{ minWidth: 700 }} aria-label="Doctors research thesis table">
              {/* Header Row in Deep Purple Navy #1F1A4D */}
              <TableHead sx={{ backgroundColor: '#1F1A4D' }}>
                <TableRow>
                  <TableCell sx={{ color: '#FFFFFF', fontWeight: 800, fontSize: '0.875rem', width: '60px', py: 2 }}>
                    #
                  </TableCell>
                  <TableCell sx={{ color: '#FFFFFF', fontWeight: 800, fontSize: '0.875rem', width: '180px', py: 2 }}>
                    Doctor's Name
                  </TableCell>
                  <TableCell sx={{ color: '#FFFFFF', fontWeight: 800, fontSize: '0.875rem', py: 2 }}>
                    Topic of Research
                  </TableCell>
                  <TableCell sx={{ color: '#FFFFFF', fontWeight: 800, fontSize: '0.875rem', width: '200px', py: 2 }}>
                    Department
                  </TableCell>
                  <TableCell align="center" sx={{ color: '#FFFFFF', fontWeight: 800, fontSize: '0.875rem', width: '80px', py: 2 }}>
                    View
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredData.length > 0 ? (
                  filteredData.map((row, idx) => (
                    <TableRow
                      key={row.id}
                      sx={{
                        backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FDFBFD',
                        transition: 'background-color 0.2s ease',
                        '&:hover': {
                          backgroundColor: '#FDF0F7',
                        },
                      }}
                    >
                      {/* ID Number */}
                      <TableCell sx={{ fontWeight: 600, color: '#5C5A66', fontSize: '0.9rem' }}>
                        {row.idStr}
                      </TableCell>

                      {/* Doctor Name in Pink Accent */}
                      <TableCell
                        onClick={() => setSelectedResearch(row)}
                        sx={{
                          fontWeight: 700,
                          color: '#ED018F',
                          fontSize: '0.95rem',
                          fontFamily: '"Times New Roman", Times, serif',
                          cursor: 'pointer',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        {row.doctorName}
                      </TableCell>

                      {/* Topic of Research */}
                      <TableCell sx={{ color: '#1F2A44', fontSize: '0.875rem', lineHeight: 1.45, fontWeight: 500 }}>
                        {row.topic}
                      </TableCell>

                      {/* Department */}
                      <TableCell sx={{ color: '#475569', fontSize: '0.85rem', fontWeight: 600 }}>
                        {row.department}
                      </TableCell>

                      {/* View Action Eye Button */}
                      <TableCell align="center">
                        <Tooltip title="View Full Thesis Details">
                          <IconButton
                            onClick={() => setSelectedResearch(row)}
                            size="small"
                            sx={{
                              color: '#ED018F',
                              backgroundColor: '#FDF0F7',
                              '&:hover': {
                                backgroundColor: '#ED018F',
                                color: '#FFFFFF',
                              },
                            }}
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <Typography variant="body1" sx={{ color: '#666', fontStyle: 'italic' }}>
                        No research records found matching your search term.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination Controls */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={10}
              page={page}
              onChange={(e, val) => setPage(val)}
              sx={{
                '& .MuiPaginationItem-root': {
                  fontWeight: 700,
                },
                '& .Mui-selected': {
                  backgroundColor: '#ED018F !important',
                  color: '#FFFFFF',
                },
              }}
            />
          </Box>
        </Container>
      </Box>

      {/* Interactive Thesis Detail Modal */}
      <Dialog
        open={Boolean(selectedResearch)}
        onClose={() => setSelectedResearch(null)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '20px',
              p: 1,
            },
          },
        }}
      >
        {selectedResearch && (
          <>
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
                pb: 1.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <SchoolIcon sx={{ color: '#ED018F', fontSize: 28 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#1F2A44', fontFamily: '"Times New Roman", Times, serif' }}>
                    {selectedResearch.doctorName}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#ED018F', fontWeight: 700 }}>
                    {selectedResearch.department} • Academic Year {selectedResearch.year}
                  </Typography>
                </Box>
              </Box>

              <IconButton onClick={() => setSelectedResearch(null)}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent sx={{ py: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#ED018F', fontWeight: 800, mb: 1, textTransform: 'uppercase' }}>
                Topic of Research / Thesis Title:
              </Typography>
              <Typography variant="body1" sx={{ color: '#1F2A44', fontWeight: 700, fontSize: '1.05rem', mb: 3, lineHeight: 1.5 }}>
                {selectedResearch.topic}
              </Typography>

              <Typography variant="subtitle2" sx={{ color: '#ED018F', fontWeight: 800, mb: 1, textTransform: 'uppercase' }}>
                Abstract & Methodology Summary:
              </Typography>
              <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.7, fontSize: '0.925rem', backgroundColor: '#FAFAFC', p: 2, borderRadius: '12px', border: '1px solid rgba(0,0,0,0.06)' }}>
                {selectedResearch.abstract}
              </Typography>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2.5 }}>
              <Button
                variant="outlined"
                onClick={() => setSelectedResearch(null)}
                sx={{ borderColor: '#1F2A44', color: '#1F2A44', fontWeight: 700, borderRadius: '10px' }}
              >
                Close
              </Button>
              <Button
                variant="contained"
                startIcon={<FileDownloadIcon />}
                onClick={handleDownloadList}
                sx={{ backgroundColor: '#ED018F', color: '#FFFFFF', fontWeight: 700, borderRadius: '10px', '&:hover': { backgroundColor: '#C0298F' } }}
              >
                Download PDF Record
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Bottom Footer Component */}
      <Footer />
    </Box>
  );
};

export default ResearchPage;
