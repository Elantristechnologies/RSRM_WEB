// =================================================================================
// REUSABLE HOSPITAL CREST LOGO COMPONENT (src/components/CrestLogo.jsx):
// Circular Hospital Emblem Logo icon render panna indha code use aagudhu
// =================================================================================
import React from 'react';
import { Box } from '@mui/material';

const CrestLogo = ({ size = 39 }) => { // Default logo size 39px set panna
  return (
    <Box
      component="img" // HTML img tag ah render panna
      src="/RSRM Hospital Logo.png" // Logo picture path location
      alt="Govt RSRM Lying In Hospital Logo" // Alternative text name for accessibility
      sx={{
        width: size, // Logo width size property pass panna
        height: size, // Logo height size property pass panna
        objectFit: 'contain', // Picture stretch aagama clear ratio ku fit aagum
        display: 'block', // Block layout display
        flexShrink: 0, // Flex container la shrink aagama exact size maintain panna
      }}
    />
  );
};

export default CrestLogo;