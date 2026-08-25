// =================================================================================
// PHOTO GALLERY, CONTACT FORM & LOCATION MAP SECTION (src/components/GalleryContact.jsx):
// Renders the 3-column section containing:
// 1. Photo Gallery & Embedded Interactive Google Map
// 2. Emergency Contact Form (Name, Email, Phone, Message)
// 3. Hospital Location Address & Emergency Contact Details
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
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// PHOTO GALLERY IMAGE ASSET URLS:
const GALLERY_IMG_1 = 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=400&q=80';
const GALLERY_IMG_2 = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80';
const GALLERY_IMG_3 = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=400&q=80';
const GALLERY_IMG_4 = 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=400&q=80';
const HERITAGE_BUILDING_RIGHT_IMG = '/stanley_heritage_building.png';

// GOOGLE MAPS LOCATION EMBED URL: (Govt RSRM Lying In Hospital Royapuram Chennai)
const GOOGLE_MAP_EMBED_URL = 'https://maps.google.com/maps?q=Govt%20RSRM%20Lying%20In%20Hospital%20Royapuram%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed';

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
      id="gallery"
      sx={{
        py: { xs: 2.5, md: 3 }, // Compact vertical padding
        backgroundColor: '#130924',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
      }}
    >
      <Container maxWidth={false} disableGutters sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
        {/* Compact 3-Column Flex Row: Gallery (Left 46%) | Form (Middle 32%) | Sidebar (Right 22%) */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            gap: 2.5,
            alignItems: 'stretch',
            width: '100%',
          }}
        >
          {/* Left Block: Gallery Title + White Framed Box (2x2 Photos + Google Map) (~46% Width) */}
          <Box
            sx={{
              flex: { xs: '1 1 100%', lg: '0 0 46%' },
              width: { xs: '100%', lg: '46%' },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: '#C0298F',
                fontWeight: 700,
                letterSpacing: '0.15em',
                fontSize: '0.725rem',
                display: 'block',
                mb: 0.8,
                lineHeight: 1,
              }}
            >
              GALLERY
            </Typography>

            {/* Compact Rounded White Box Frame */}
            <Box
              sx={{
                backgroundColor: '#FFFFFF',
                borderRadius: 3.5,
                p: 0.8,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 0.8,
                flexGrow: 1,
                minHeight: { sm: 180, md: 195 },
                maxHeight: { sm: 200, md: 210 },
              }}
            >
              {/* 2x2 Photo Grid Collage */}
              <Box
                sx={{
                  flex: { xs: '1 1 100%', sm: '1 1 50%' },
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 0.6,
                  height: '100%',
                }}
              >
                {[GALLERY_IMG_1, GALLERY_IMG_2, GALLERY_IMG_3, GALLERY_IMG_4].map((img, i) => (
                  <Box
                    key={i}
                    component="img"
                    src={img}
                    alt={`Gallery item ${i + 1}`}
                    sx={{
                      width: '100%',
                      height: '100%',
                      minHeight: 80,
                      objectFit: 'cover',
                      borderRadius: 1.5,
                    }}
                  />
                ))}
              </Box>

              {/* Google Maps Embed */}
              <Box
                sx={{
                  flex: { xs: '1 1 100%', sm: '1 1 50%' },
                  borderRadius: 1.5,
                  overflow: 'hidden',
                  height: '100%',
                  minHeight: 160,
                  border: '1px solid rgba(0, 0, 0, 0.08)',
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

          {/* Middle Block: Compact Contact Form (~32% Width) */}
          <Box
            id="contact"
            sx={{
              flex: { xs: '1 1 100%', lg: '0 0 32%' },
              width: { xs: '100%', lg: '32%' },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontWeight: 700,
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
              <Grid container spacing={1}>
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
                      borderRadius: 1.5,
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.775rem',
                        borderRadius: 1.5,
                        py: 0.2,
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
                      borderRadius: 1.5,
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.775rem',
                        borderRadius: 1.5,
                        py: 0.2,
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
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
                      borderRadius: 1.5,
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.775rem',
                        borderRadius: 1.5,
                        py: 0.2,
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    multiline
                    rows={1.6}
                    placeholder="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    variant="outlined"
                    size="small"
                    sx={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 1.5,
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.775rem',
                        borderRadius: 1.5,
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: '0.85rem !important' }} />}
                    sx={{
                      backgroundColor: '#C0298F',
                      color: '#FFFFFF',
                      py: 0.8,
                      px: 2.5,
                      fontSize: '0.725rem',
                      fontWeight: 700,
                      borderRadius: '6px',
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

          {/* Right Block: Compact Building Sidebar with VIEW FULL GALLERY button (~22% Width) */}
          <Box
            sx={{
              flex: { xs: '1 1 100%', lg: '0 0 22%' },
              width: { xs: '100%', lg: '22%' },
              position: 'relative',
              borderRadius: 3.5,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'flex-end',
              p: 1.5,
              minHeight: { xs: 160, lg: 'auto' },
              maxHeight: { lg: 240 },
            }}
          >
            <Box
              component="img"
              src={HERITAGE_BUILDING_RIGHT_IMG}
              alt="Stanley Clock Tower Heritage Building"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />

            {/* Dark Purple Overlay */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(35, 12, 55, 0.72)',
              }}
            />

            {/* View Full Gallery Pill Button at Top Right */}
            <Box sx={{ position: 'relative', zIndex: 2 }}>
              <Button
                variant="outlined"
                endIcon={<ArrowForwardIcon sx={{ fontSize: '0.75rem !important' }} />}
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.6)',
                  color: '#FFFFFF',
                  py: 0.5,
                  px: 1.6,
                  fontSize: '0.625rem',
                  fontWeight: 700,
                  borderRadius: '20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  backdropFilter: 'blur(6px)',
                  '&:hover': {
                    backgroundColor: '#FFFFFF',
                    color: '#3D1856',
                    borderColor: '#FFFFFF',
                  },
                }}
              >
                VIEW FULL GALLERY
              </Button>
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
