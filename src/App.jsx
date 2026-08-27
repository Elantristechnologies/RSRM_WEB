import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import HomePage from './pages/HomePage';
import ResearchPage from './pages/ResearchPage';
import NewsEventsPage from './pages/NewsEventsPage';
import ServicesPage from './pages/ServicesPage';
import HospitalDataPage from './pages/HospitalDataPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/news-events" element={<NewsEventsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/hospital-data" element={<HospitalDataPage />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
