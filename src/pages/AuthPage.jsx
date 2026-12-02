import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
} from '@mui/material';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CrestLogo from '../components/CrestLogo';
import { ERP_API_BASE_URL } from '../config';

// =================================================================================
// SHOWCASE SLIDES FOR LEFT PANEL (GRID COLUMN 1)
// =================================================================================
const showcaseSlides = [
  {
    badge: 'GOVT RSRM HOSPITAL PORTAL',
    icon: <MedicalServicesIcon sx={{ fontSize: 56, color: '#ED018F' }} />,
    title: 'Clinical & Patient Records',
    description:
      'Paperless clinical logs for maternity care, automated OPD case distribution, and swift multi-tier departmental approvals.',
  },
  {
    badge: 'DOCTOR & STAFF WORKSPACE',
    icon: <CalendarMonthIcon sx={{ fontSize: 56, color: '#3D1856' }} />,
    title: 'Duty Rosters & Scheduling',
    description:
      'Live doctor on-call schedules, emergency shift rotations, and automated attendance logging for medical personnel.',
  },
  {
    badge: 'DIAGNOSTICS & TELEMETRY',
    icon: <LocalHospitalIcon sx={{ fontSize: 56, color: '#ED018F' }} />,
    title: 'Laboratory & High-Risk Ward SCADA',
    description:
      'Centralized laboratory telemetry, blood bank real-time units tracking, and neonatology vital monitors integration.',
  },
];

const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Mode: 'signin' or 'signup'
  const [mode, setMode] = useState('signin');
  const [activeSlide, setActiveSlide] = useState(0);

  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // API Call States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Sign Up Form State (Only Employee Code, No Employee ID)
  const [employeeName, setEmployeeName] = useState('');
  const [employeeCode, setEmployeeCode] = useState('');
  const [emailId, setEmailId] = useState('');
  const [designation, setDesignation] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [createPassword, setCreatePassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Forgot Password Dialog State
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  // Restore saved email if rememberMe was previously selected
  useEffect(() => {
    const saved = localStorage.getItem('savedEmail');
    if (saved) {
      setSignInEmail(saved);
      setRememberMe(true);
    }
  }, []);

  // Auto detect initial mode from route or query params
  useEffect(() => {
    if (location.pathname.includes('signup') || location.pathname.includes('register')) {
      setMode('signup');
    } else {
      setMode('signin');
    }
  }, [location.pathname]);

  // Carousel timer for left side showcase card
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showcaseSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!signInEmail || !signInPassword) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${ERP_API_BASE_URL}/api/Login/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': '*/*',
        },
        body: JSON.stringify({
          emailId: signInEmail.trim(),
          password: signInPassword,
        }),
      });

      const data = await res.json();

      if (res.ok && data.status) {
        setSuccessMsg(data.message || 'Login successful!');
        localStorage.setItem('token', data.data?.token || '');
        localStorage.setItem('user', JSON.stringify(data.data || {}));
        localStorage.setItem('userName', data.data?.name || '');
        localStorage.setItem('userDesignation', data.data?.designationName || '');
        localStorage.setItem('isLoggedIn', 'true');

        if (rememberMe) {
          localStorage.setItem('savedEmail', signInEmail);
        } else {
          localStorage.removeItem('savedEmail');
        }

        setTimeout(() => {
          navigate('/duty-roster');
        }, 800);
      } else {
        setErrorMsg(data.message || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Server connection failed. Please ensure backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (!agreeTerms) {
      alert('Please agree to the Terms of Service & Privacy Policy.');
      return;
    }
    alert(
      `Registering Employee: ${employeeName} (Code: ${employeeCode}), Designation: ${designation}`
    );
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotSubmitted(true);
    setTimeout(() => {
      setForgotOpen(false);
      setForgotSubmitted(false);
      setForgotEmail('');
    }, 2200);
  };

  const currentSlide = showcaseSlides[activeSlide];

  return (
    <Box
      sx={{
        width: '100vw',
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        backgroundColor: '#FFFFFF',
        overflowX: 'hidden',
      }}
    >
      {/* =========================================================================
          LEFT COLUMN: BRANDED HOSPITAL SHOWCASE (Matches Referral Screenshot)
          ========================================================================= */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'radial-gradient(circle at center, #5E2880 0%, #3D1856 55%, #2A0F3D 100%)',
          color: '#FFFFFF',
          p: { md: 5, lg: 8 },
          position: 'relative',
          overflow: 'hidden',
          minHeight: '100vh',
        }}
      >
        {/* Subtle Decorative Background Rings */}
        <Box
          sx={{
            position: 'absolute',
            width: '650px',
            height: '650px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            width: '900px',
            height: '900px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Status Pill */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.2,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(10px)',
            px: 2.5,
            py: 0.8,
            borderRadius: '50px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            zIndex: 2,
          }}
        >
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#00E676',
              boxShadow: '0 0 8px #00E676',
            }}
          />
          <Typography
            variant="caption"
            sx={{
              letterSpacing: '0.12em',
              fontWeight: 700,
              fontSize: '0.72rem',
              color: '#FFFFFF',
            }}
          >
            {currentSlide.badge}
          </Typography>
        </Box>

        {/* Central Floating Feature Card */}
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            color: '#1F2A44',
            borderRadius: '24px',
            p: { md: 4, lg: 5 },
            maxWidth: '430px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.28)',
            zIndex: 2,
            transition: 'all 0.35s ease',
          }}
        >
          {/* Card Illustration / Icon area */}
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: '22px',
              backgroundColor: '#F7F5FA',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              border: '1px solid rgba(61, 24, 86, 0.08)',
            }}
          >
            {currentSlide.icon}
          </Box>

          <Typography
            variant="h6"
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 700,
              fontSize: '1.25rem',
              color: '#1F2A44',
              mb: 1.2,
            }}
          >
            {currentSlide.title}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: '#5C5A66',
              fontSize: '0.85rem',
              lineHeight: 1.6,
              mb: 3,
            }}
          >
            {currentSlide.description}
          </Typography>

          {/* Learn More Pill Button */}
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate('/')}
            sx={{
              borderColor: 'rgba(61, 24, 86, 0.2)',
              color: '#3D1856',
              borderRadius: '50px',
              px: 3,
              py: 0.8,
              fontSize: '0.78rem',
              fontWeight: 600,
              textTransform: 'none',
              mb: 3,
              '&:hover': {
                borderColor: '#ED018F',
                backgroundColor: 'rgba(237, 1, 143, 0.05)',
                color: '#ED018F',
              },
            }}
          >
            Explore Hospital
          </Button>

          {/* Carousel Pagination Dots */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
            {showcaseSlides.map((_, idx) => (
              <Box
                key={idx}
                onClick={() => setActiveSlide(idx)}
                sx={{
                  width: activeSlide === idx ? 22 : 8,
                  height: 8,
                  borderRadius: '4px',
                  backgroundColor: activeSlide === idx ? '#ED018F' : '#D1CBD8',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Bottom Tagline */}
        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255, 255, 255, 0.85)',
            textAlign: 'center',
            maxWidth: '380px',
            fontSize: '0.88rem',
            fontWeight: 400,
            zIndex: 2,
            lineHeight: 1.5,
          }}
        >
          Streamline clinical operations and patient care in one secure medical platform.
        </Typography>
      </Box>

      {/* =========================================================================
          RIGHT COLUMN: AUTHENTICATION FORM (Matches Referral Form Layout)
          ========================================================================= */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: { xs: 3, sm: 5, lg: 7 },
          minHeight: '100vh',
          backgroundColor: '#FFFFFF',
          position: 'relative',
        }}
      >
        {/* Back to Home Button */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{
            position: 'absolute',
            top: { xs: 16, sm: 24 },
            left: { xs: 16, sm: 32 },
            color: '#5C5A66',
            fontSize: '0.75rem',
            textTransform: 'none',
            '&:hover': { color: '#3D1856', backgroundColor: 'transparent' },
          }}
        >
          Back to Website
        </Button>

        <Box sx={{ width: '100%', maxWidth: '440px', mt: { xs: 4, sm: 0 } }}>
          {/* Hospital Logo & Brand Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <CrestLogo size={48} />
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  color: '#1F2A44',
                  lineHeight: 1.2,
                  letterSpacing: '0.02em',
                }}
              >
                GOVT RSRM HOSPITAL
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#5C5A66',
                  fontSize: '0.72rem',
                  display: 'block',
                  fontWeight: 600,
                }}
              >
                STANLEY MEDICAL COLLEGE, CHENNAI
              </Typography>
            </Box>
          </Box>

          {/* Toggle Pills: Sign In | Create Account */}
          <Box
            sx={{
              display: 'inline-flex',
              backgroundColor: '#F4F2F7',
              borderRadius: '50px',
              p: 0.5,
              mb: 3.5,
              border: '1px solid #EBE7F1',
            }}
          >
            <Button
              onClick={() => setMode('signin')}
              sx={{
                borderRadius: '50px',
                px: 2.8,
                py: 0.8,
                fontSize: '0.8125rem',
                fontWeight: mode === 'signin' ? 700 : 600,
                color: mode === 'signin' ? '#FFFFFF' : '#5C5A66',
                backgroundColor: mode === 'signin' ? '#3D1856' : 'transparent',
                textTransform: 'none',
                boxShadow: mode === 'signin' ? '0 4px 12px rgba(61, 24, 86, 0.25)' : 'none',
                '&:hover': {
                  backgroundColor: mode === 'signin' ? '#2A0F3D' : 'rgba(61, 24, 86, 0.05)',
                },
              }}
            >
              Sign In
            </Button>
            <Button
              onClick={() => setMode('signup')}
              sx={{
                borderRadius: '50px',
                px: 2.8,
                py: 0.8,
                fontSize: '0.8125rem',
                fontWeight: mode === 'signup' ? 700 : 600,
                color: mode === 'signup' ? '#FFFFFF' : '#5C5A66',
                backgroundColor: mode === 'signup' ? '#ED018F' : 'transparent',
                textTransform: 'none',
                boxShadow: mode === 'signup' ? '0 4px 12px rgba(237, 1, 143, 0.25)' : 'none',
                '&:hover': {
                  backgroundColor: mode === 'signup' ? '#C0298F' : 'rgba(237, 1, 143, 0.05)',
                },
              }}
            >
              Create Account
            </Button>
          </Box>

          {/* ===================================================================
              FORM VIEW 1: SIGN IN
              =================================================================== */}
          {mode === 'signin' ? (
            <Box component="form" onSubmit={handleSignInSubmit}>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontWeight: 700,
                  fontSize: { xs: '1.75rem', sm: '2rem' },
                  color: '#1F2A44',
                  mb: 0.8,
                }}
              >
                Sign In
              </Typography>
              <Typography variant="body2" sx={{ color: '#5C5A66', mb: 3.5 }}>
                Enter your credentials to access your hospital account
              </Typography>

              {/* Alert Messages */}
              {errorMsg && (
                <Alert
                  severity="error"
                  onClose={() => setErrorMsg('')}
                  sx={{ mb: 2.5, borderRadius: '12px', fontSize: '0.84rem' }}
                >
                  {errorMsg}
                </Alert>
              )}

              {successMsg && (
                <Alert
                  severity="success"
                  sx={{ mb: 2.5, borderRadius: '12px', fontSize: '0.84rem' }}
                >
                  {successMsg}
                </Alert>
              )}

              {/* Email Address */}
              <Typography
                variant="caption"
                sx={{ fontWeight: 600, color: '#1F2A44', mb: 0.7, display: 'block' }}
              >
                Email Address or Username
              </Typography>
              <TextField
                fullWidth
                required
                disabled={isSubmitting}
                placeholder="Enter your email or username"
                type="email"
                value={signInEmail}
                onChange={(e) => setSignInEmail(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 2.2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    backgroundColor: '#FFFFFF',
                    '& fieldset': { borderColor: '#E5E3EA' },
                    '&:hover fieldset': { borderColor: '#3D1856' },
                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                  },
                }}
              />

              {/* Password */}
              <Typography
                variant="caption"
                sx={{ fontWeight: 600, color: '#1F2A44', mb: 0.7, display: 'block' }}
              >
                Password
              </Typography>
              <TextField
                fullWidth
                required
                disabled={isSubmitting}
                placeholder="Enter your password"
                type={showSignInPassword ? 'text' : 'password'}
                value={signInPassword}
                onChange={(e) => setSignInPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setShowSignInPassword(!showSignInPassword)}
                        edge="end"
                      >
                        {showSignInPassword ? (
                          <VisibilityOff sx={{ fontSize: 19, color: '#8E8C99' }} />
                        ) : (
                          <Visibility sx={{ fontSize: 19, color: '#8E8C99' }} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 1.5,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    backgroundColor: '#FFFFFF',
                    '& fieldset': { borderColor: '#E5E3EA' },
                    '&:hover fieldset': { borderColor: '#3D1856' },
                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                  },
                }}
              />

              {/* Remember Me & Forgot Password */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 3,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      size="small"
                      sx={{
                        color: '#8E8C99',
                        '&.Mui-checked': { color: '#ED018F' },
                      }}
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ color: '#5C5A66', fontSize: '0.82rem' }}>
                      Remember me
                    </Typography>
                  }
                />
                <Typography
                  variant="body2"
                  onClick={() => setForgotOpen(true)}
                  sx={{
                    color: '#ED018F',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  Forgot password?
                </Typography>
              </Box>

              {/* Sign In Button */}
              <Button
                type="submit"
                fullWidth
                disabled={isSubmitting}
                variant="contained"
                sx={{
                  py: 1.4,
                  borderRadius: '50px',
                  backgroundColor: '#ED018F',
                  backgroundImage: 'linear-gradient(135deg, #ED018F 0%, #3D1856 100%)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  letterSpacing: '0.04em',
                  textTransform: 'none',
                  boxShadow: '0 8px 20px rgba(237, 1, 143, 0.28)',
                  opacity: isSubmitting ? 0.8 : 1,
                  '&:hover': {
                    backgroundImage: 'linear-gradient(135deg, #C0298F 0%, #2A0F3D 100%)',
                    boxShadow: '0 10px 24px rgba(237, 1, 143, 0.38)',
                  },
                }}
              >
                {isSubmitting ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                    <CircularProgress size={20} sx={{ color: '#FFFFFF' }} />
                    <span>Signing In...</span>
                  </Box>
                ) : (
                  'Sign In'
                )}
              </Button>

              {/* Switch to Sign Up */}
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Typography variant="body2" sx={{ color: '#5C5A66', fontSize: '0.85rem' }}>
                  Don’t have an account yet?{' '}
                  <Box
                    component="span"
                    onClick={() => setMode('signup')}
                    sx={{
                      color: '#ED018F',
                      fontWeight: 700,
                      cursor: 'pointer',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    Register now
                  </Box>
                </Typography>
              </Box>
            </Box>
          ) : (
            /* ===================================================================
               FORM VIEW 2: SIGN UP / CREATE ACCOUNT (ONLY EMPLOYEE CODE)
               =================================================================== */
            <Box component="form" onSubmit={handleSignUpSubmit}>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontWeight: 700,
                  fontSize: { xs: '1.75rem', sm: '2rem' },
                  color: '#1F2A44',
                  mb: 0.8,
                }}
              >
                Let's get started.
              </Typography>
              <Typography variant="body2" sx={{ color: '#5C5A66', mb: 3 }}>
                Create your staff account for hospital intranet access
              </Typography>

              {/* 1. Employee Name */}
              <TextField
                fullWidth
                required
                placeholder="Employee Name"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 1.8,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '& fieldset': { borderColor: '#E5E3EA' },
                    '&:hover fieldset': { borderColor: '#3D1856' },
                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                  },
                }}
              />

              {/* 2. Employee Code */}
              <TextField
                fullWidth
                required
                placeholder="Employee Code (e.g. SMC-DOC-104)"
                value={employeeCode}
                onChange={(e) => setEmployeeCode(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 1.8,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '& fieldset': { borderColor: '#E5E3EA' },
                    '&:hover fieldset': { borderColor: '#3D1856' },
                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                  },
                }}
              />

              {/* 3. Email ID */}
              <TextField
                fullWidth
                required
                type="email"
                placeholder="Email Address"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 1.8,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '& fieldset': { borderColor: '#E5E3EA' },
                    '&:hover fieldset': { borderColor: '#3D1856' },
                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                  },
                }}
              />

              {/* 4. Designation (Dropdown) */}
              <FormControl fullWidth sx={{ mb: 1.8 }}>
                <Select
                  value={designation}
                  displayEmpty
                  onChange={(e) => setDesignation(e.target.value)}
                  startAdornment={
                    <InputAdornment position="start">
                      <WorkOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                    </InputAdornment>
                  }
                  sx={{
                    borderRadius: '12px',
                    '& fieldset': { borderColor: '#E5E3EA' },
                    '&:hover fieldset': { borderColor: '#3D1856' },
                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                    fontSize: '0.9rem',
                    color: designation ? '#1F2A44' : '#8E8C99',
                  }}
                >
                  <MenuItem value="" disabled>
                    Select Designation
                  </MenuItem>
                  <MenuItem value="Professor & HOD">Professor & HOD</MenuItem>
                  <MenuItem value="Associate Professor">Associate Professor</MenuItem>
                  <MenuItem value="Assistant Professor">Assistant Professor</MenuItem>
                  <MenuItem value="Senior Resident">Senior Resident</MenuItem>
                  <MenuItem value="Junior Resident / PG">Junior Resident / PG</MenuItem>
                  <MenuItem value="Duty Medical Officer">Duty Medical Officer</MenuItem>
                  <MenuItem value="Nursing Superintendent / Staff Nurse">
                    Nursing Superintendent / Staff Nurse
                  </MenuItem>
                  <MenuItem value="Administrative Officer">Administrative Officer</MenuItem>
                  <MenuItem value="Lab Technician">Lab Technician</MenuItem>
                  <MenuItem value="Other">Other Staff</MenuItem>
                </Select>
              </FormControl>

              {/* 5. Phone No */}
              <TextField
                fullWidth
                required
                type="tel"
                placeholder="Mobile Number"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                      <Typography
                        variant="body2"
                        sx={{ color: '#5C5A66', ml: 0.5, mr: 0.8, fontWeight: 600 }}
                      >
                        +91
                      </Typography>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 1.8,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '& fieldset': { borderColor: '#E5E3EA' },
                    '&:hover fieldset': { borderColor: '#3D1856' },
                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                  },
                }}
              />

             

              {/* Terms Checkbox */}
              <Box sx={{ mb: 3 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      size="small"
                      sx={{
                        color: '#8E8C99',
                        '&.Mui-checked': { color: '#ED018F' },
                      }}
                    />
                  }
                  label={
                    <Typography variant="caption" sx={{ color: '#5C5A66', fontSize: '0.8rem' }}>
                      I agree to the{' '}
                      <Box component="span" sx={{ color: '#ED018F', fontWeight: 600 }}>
                        Terms of Service
                      </Box>{' '}
                      and{' '}
                      <Box component="span" sx={{ color: '#ED018F', fontWeight: 600 }}>
                        Privacy Policy
                      </Box>
                      .
                    </Typography>
                  }
                />
              </Box>

              {/* Create My Account Button */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  py: 1.4,
                  borderRadius: '50px',
                  backgroundColor: '#ED018F',
                  backgroundImage: 'linear-gradient(135deg, #ED018F 0%, #3D1856 100%)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  letterSpacing: '0.04em',
                  textTransform: 'none',
                  boxShadow: '0 8px 20px rgba(237, 1, 143, 0.28)',
                  '&:hover': {
                    backgroundImage: 'linear-gradient(135deg, #C0298F 0%, #2A0F3D 100%)',
                    boxShadow: '0 10px 24px rgba(237, 1, 143, 0.38)',
                  },
                }}
              >
                Create my account
              </Button>

              {/* Switch to Sign In */}
              <Box sx={{ textAlign: 'center', mt: 2.5 }}>
                <Typography variant="body2" sx={{ color: '#5C5A66', fontSize: '0.85rem' }}>
                  Already registered?{' '}
                  <Box
                    component="span"
                    onClick={() => setMode('signin')}
                    sx={{
                      color: '#ED018F',
                      fontWeight: 700,
                      cursor: 'pointer',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    Sign in here
                  </Box>
                </Typography>
              </Box>
            </Box>
          )}
        </Box>

        {/* =====================================================================
            FORGOT PASSWORD DIALOG
            ===================================================================== */}
        <Dialog
          open={forgotOpen}
          onClose={() => setForgotOpen(false)}
          PaperProps={{
            sx: { borderRadius: '20px', p: 1, maxWidth: '420px', width: '100%' },
          }}
        >
          <DialogTitle
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 700,
              fontSize: '1.35rem',
              color: '#1F2A44',
            }}
          >
            Reset Password
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" sx={{ color: '#5C5A66', mb: 2.5 }}>
              Enter your registered official email address. We will send you an OTP / password reset
              link.
            </Typography>
            {forgotSubmitted && (
              <Alert severity="success" sx={{ mb: 2, borderRadius: '10px' }}>
                Password reset instructions sent to your email!
              </Alert>
            )}
            <TextField
              autoFocus
              fullWidth
              label="Registered Email ID"
              type="email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon sx={{ color: '#8E8C99', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                },
              }}
            />
          </DialogContent>
          <DialogActions sx={{ p: 2.5, pt: 0 }}>
            <Button
              onClick={() => setForgotOpen(false)}
              sx={{ color: '#5C5A66', textTransform: 'none', fontWeight: 600 }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleForgotSubmit}
              variant="contained"
              sx={{
                borderRadius: '50px',
                backgroundColor: '#3D1856',
                color: '#FFFFFF',
                textTransform: 'none',
                px: 3,
                fontWeight: 600,
                '&:hover': { backgroundColor: '#2A0F3D' },
              }}
            >
              Send Reset Link
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default AuthPage;