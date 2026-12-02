import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import ScrollToTop from './components/ScrollToTop'; // <-- 1. Import ScrollToTop
import HomePage from './pages/HomePage';
import ResearchPage from './pages/ResearchPage';
import NewsEventsPage from './pages/NewsEventsPage';
import ServicesPage from './pages/ServicesPage';
import HospitalDataPage from './pages/HospitalDataPage';
import DutyRosterPage from './pages/DutyRostersPage';
import HistoryPage from './pages/HistoryPage';
import AuthPage from './pages/AuthPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ScrollToTop /> {/* <-- 2. Add right above <Routes> so every page opens at top */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/news-events" element={<NewsEventsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/hospital-data" element={<HospitalDataPage />} />
        <Route path="/duty-roster" element={<DutyRosterPage />} />
        <Route path="/history" element={<HistoryPage />} />
         <Route path="/signin" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;