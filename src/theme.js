import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0F1E3D',
      light: '#13224A',
      dark: '#0A1529',
    },
    secondary: {
      main: '#C89B3C',
      light: '#D4A64A',
      dark: '#B08830',
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
      light: '#F5F6F8',
    },
    text: {
      primary: '#0F1E3D',
      secondary: '#5C6470',
    },
  },
  typography: {
    fontFamily: '"Inter", "Poppins", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
      color: '#0F1E3D',
    },
    h2: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
      color: '#0F1E3D',
    },
    h3: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      color: '#0F1E3D',
    },
    h4: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      color: '#0F1E3D',
    },
    h5: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      color: '#0F1E3D',
    },
    h6: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      color: '#0F1E3D',
    },
    body1: {
      fontFamily: '"Inter", sans-serif',
      color: '#5C6470',
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
      color: '#5C6470',
    },
    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 30,
          padding: '10px 28px',
          fontSize: '0.8rem',
          letterSpacing: '0.1em',
          minHeight: 44,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
        },
        body: {
          overflowX: 'hidden',
        },
      },
    },
  },
});

export default theme;
