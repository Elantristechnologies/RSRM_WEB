// =================================================================================
// FOOTER ENQUIRIES, ADDRESS & CONTACT FORM SECTION (src/components/GalleryContact.jsx):
// Renders the 2-column section containing:
// 1. Hospital Address, Timings, Enquiries & Interactive Google Map (White Box Card)
// 2. Send Us A Message Contact Form (Right Side)
// =================================================================================
import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
  Grid,
  Link,
  Stack,
  Divider,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DirectionsIcon from '@mui/icons-material/Directions';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

// GOOGLE MAPS LOCATION EMBED URL: (Govt RSRM Lying In Hospital Royapuram Chennai)
const GOOGLE_MAP_EMBED_URL = 'https://maps.google.com/maps?q=Govt%20RSRM%20Lying%20In%20Hospital%20Royapuram%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed';
const GOOGLE_MAPS_DIRECTIONS_URL = 'https://maps.google.com/?q=Govt+RSRM+Lying+In+Hospital+Royapuram+Chennai';

const GalleryContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 3, md: 4.5 },
        backgroundColor: '#130924',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        {/* 2-Column Layout: Address, Enquiries & Map Card (~60%) | Contact Form Right (~40%) */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            gap: { xs: 3, lg: 3.5 },
            alignItems: 'stretch',
            width: '100%',
          }}
        >
          {/* COLUMN 1 (LEFT): Address, Timings, Enquiries & Google Map Card (~60% Width) */}
          <Box
            sx={{
              flex: { xs: '1 1 100%', lg: '0 0 60%' },
              width: { xs: '100%', lg: '60%' },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: '#C0298F',
                fontWeight: 800,
                letterSpacing: '0.15em',
                fontSize: '0.725rem',
                display: 'block',
                mb: 0.8,
                lineHeight: 1,
              }}
            >
              HOSPITAL LOCATION, ADDRESS & ENQUIRIES
            </Typography>

            {/* Rounded White Box Card */}
            <Box
              sx={{
                backgroundColor: '#FFFFFF',
                borderRadius: '12px',
                p: { xs: 2, sm: 2.5 },
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                color: '#1F2A44',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexGrow: 1,
                gap: 1.5,
              }}
            >
              {/* Card Content: Details & Enquiries (Left) & Google Map Embed (Right) */}
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: 'stretch', height: '100%' }}>
                {/* Left Side Details & Enquiries */}
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 1.2 }}>
                  {/* Address Section */}
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        color: '#1F2A44',
                        mb: 0.3,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.4,
                      }}
                    >
                      <LocationOnIcon sx={{ fontSize: 17, color: '#C0298F' }} />
                      Address
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#555461', fontSize: '0.775rem', lineHeight: 1.4 }}>
                      W Cemetery Rd, Mottai Thottam, Royapuram, Chennai, TN 600013
                    </Typography>
                  </Box>

                  <Divider sx={{ borderStyle: 'dashed', borderColor: 'rgba(61, 24, 86, 0.12)', my: 0.2 }} />

                  {/* Row: Hospital Enquiry (Left) & Timings (Right) */}
                  <Grid container spacing={1.5}>
                    {/* General Hospital Enquiry */}
                    <Grid item xs={12} sm={6}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 800,
                          color: '#1F2A44',
                          fontSize: '0.825rem',
                          mb: 0.4,
                        }}
                      >
                        Hospital Enquiry:-
                      </Typography>
                      <Stack spacing={0.3}>
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#555461',
                            fontSize: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                          }}
                        >
                          <PhoneIcon sx={{ fontSize: 14, color: '#C0298F' }} />
                          <strong>Call Us:</strong> (+91) 9884060315
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#555461',
                            fontSize: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                          }}
                        >
                          <EmailIcon sx={{ fontSize: 14, color: '#C0298F' }} />
                          <strong>Mail Us:</strong> rsrmhospital@gmail.com
                        </Typography>
                      </Stack>
                    </Grid>

                    {/* Timings (In place of Emergency Enquiry) */}
                    <Grid item xs={12} sm={6}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 800,
                          color: '#1F2A44',
                          fontSize: '0.825rem',
                          mb: 0.4,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.4,
                        }}
                      >
                        <AccessTimeIcon sx={{ fontSize: 16, color: '#C0298F' }} />
                        Timings:-
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: '#1F2A44', fontSize: '0.75rem', display: 'block', mb: 0.2 }}>
                        Mon - Sun
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#555461', fontSize: '0.75rem', display: 'block' }}>
                        11:00 AM - 05:00 PM
                      </Typography>
                    </Grid>
                  </Grid>

                  {/* Get Directions Link */}
                  <Box sx={{ pt: 0.8, borderTop: '1px dashed rgba(61, 24, 86, 0.12)' }}>
                    <Link
                      href={GOOGLE_MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      underline="hover"
                      sx={{
                        color: '#00838F',
                        fontWeight: 800,
                        fontSize: '0.775rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.4,
                        '&:hover': { color: '#005662' },
                      }}
                    >
                      <DirectionsIcon sx={{ fontSize: 16 }} />
                      Get Directions
                    </Link>
                  </Box>
                </Box>

                {/* Right Side: Embedded Google Map */}
                <Box
                  sx={{
                    width: { xs: '100%', sm: '180px', md: '210px' },
                    height: { xs: '140px', sm: '100%' },
                    minHeight: 150,
                    borderRadius: '10px',
                    overflow: 'hidden',
                    flexShrink: 0,
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                  }}
                >
                  <iframe
                    title="Govt RSRM Lying In Hospital Map"
                    src={GOOGLE_MAP_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  />
                </Box>
              </Box>
            </Box>
          </Box>

          {/* COLUMN 2 (RIGHT): Send Us A Message Form (~40% Width) */}
          <Box
            sx={{
              flex: { xs: '1 1 100%', lg: '0 0 40%' },
              width: { xs: '100%', lg: '40%' },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontWeight: 800,
                letterSpacing: '0.12em',
                fontSize: '0.725rem',
                display: 'block',
                mb: 0.8,
                lineHeight: 1,
              }}
            >
              SEND US A MESSAGE
            </Typography>

            <Box component="form" onSubmit={handleSubmit} sx={{ flexGrow: 1 }}>
              <Grid container spacing={1.2}>
                {/* Row 1: Your Name (50%) & Email Address (50%) */}
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    required
                    placeholder="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    variant="outlined"
                    size="small"
                    sx={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.825rem',
                        borderRadius: '10px',
                        height: '42px',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    required
                    type="email"
                    placeholder="Email Address"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    size="small"
                    sx={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.825rem',
                        borderRadius: '10px',
                        height: '42px',
                      },
                    }}
                  />
                </Grid>

                {/* Row 2: Phone Number (50%) & Your Message (50%) */}
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    placeholder="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    variant="outlined"
                    size="small"
                    sx={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.825rem',
                        borderRadius: '10px',
                        height: '42px',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    required
                    placeholder="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    variant="outlined"
                    size="small"
                    sx={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.825rem',
                        borderRadius: '10px',
                        height: '42px',
                      },
                    }}
                  />
                </Grid>

                {/* Submit Button */}
                <Grid item xs={12} sm={6}>
                  <Button
                    type="submit"
                    variant="contained"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: '0.85rem !important' }} />}
                    sx={{
                      backgroundColor: '#C0298F',
                      color: '#FFFFFF',
                      py: 1,
                      px: 2.5,
                      fontSize: '0.775rem',
                      fontWeight: 700,
                      borderRadius: '10px',
                      width: '100%',
                      boxShadow: '0 4px 12px rgba(192, 41, 143, 0.4)',
                      '&:hover': {
                        backgroundColor: '#A02076',
                      },
                    }}
                  >
                    SEND MESSAGE
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Form Submission Feedback */}
      <Snackbar
        open={submitted}
        autoHideDuration={4000}
        onClose={() => setSubmitted(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSubmitted(false)} severity="success" sx={{ width: '100%' }}>
          Thank you! Your message has been sent successfully.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default GalleryContact;
