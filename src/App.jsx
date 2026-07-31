import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import theme from './theme';
import TopUtilityBar from './components/TopUtilityBar';
import MainNavbar from './components/MainNavbar';
import Hero from './components/Hero';
import AboutAndHOD from './components/AboutAndHOD';
import StatsBar from './components/StatsBar';
import NewsAndEvents from './components/NewsAndEvents';
import HighlightGrid from './components/HighlightGrid';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ overflowX: 'hidden' }}>
        <TopUtilityBar />
        <MainNavbar />
        <Hero />
        <AboutAndHOD />
        <StatsBar />
        <NewsAndEvents />
        <HighlightGrid />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
