// =================================================================================
// DEPARTMENT STAFF ANALYTICS COMPONENT (src/components/DepartmentStaffAnalytics.jsx):
// Displays staff counts per department with interactive expansion of designation breakdown cards.
// =================================================================================
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  Paper,
  IconButton,
  Tooltip,
  Collapse,
  Chip,
  Button,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import BadgeIcon from '@mui/icons-material/Badge';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PersonIcon from '@mui/icons-material/Person';
import DomainIcon from '@mui/icons-material/Domain';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

// Department overview list (summary count per department)
const departmentSummaryData = [
  { deptKey: 'Department of OBG', title: 'Department of OBG', count: '33', note: 'OBG Staff Strength', color: '#ED018F', bg: '#FDF0F7', icon: <DomainIcon sx={{ color: '#ED018F' }} /> },
  { deptKey: 'Department of Paediatrics', title: 'Department of Paediatrics', count: '4', note: 'Paediatrics Staff', color: '#3B82F6', bg: '#EBF5FF', icon: <DomainIcon sx={{ color: '#3B82F6' }} /> },
  { deptKey: 'Department of Anaesthesia', title: 'Department of Anaesthesia', count: '7', note: 'Anaesthesia Staff', color: '#F59E0B', bg: '#FEF3C7', icon: <DomainIcon sx={{ color: '#F59E0B' }} /> },
  { deptKey: 'Department of Radiology', title: 'Department of Radiology', count: '3', note: 'Radiology Staff', color: '#6366F1', bg: '#EEF2FF', icon: <DomainIcon sx={{ color: '#6366F1' }} /> },
  { deptKey: 'Central Lab', title: 'Central Lab', count: '3', note: 'Central Lab Staff', color: '#8B5CF6', bg: '#F3E8FF', icon: <DomainIcon sx={{ color: '#8B5CF6' }} /> },
  { deptKey: 'Blood Bank', title: 'Blood Bank', count: '1', note: 'Blood Bank Officer', color: '#EC4899', bg: '#FCE7F3', icon: <DomainIcon sx={{ color: '#EC4899' }} /> },
];

// Designation breakdown cards data per department
const departmentBreakdownData = {
  'Department of OBG': [
    { title: 'Professor and HOD', count: '1', note: '', color: '#10B981', bg: '#E6F4EA', icon: <SchoolIcon sx={{ color: '#10B981' }} /> },
    { title: 'Professor of OBG', count: '6', note: '(1 deputed to IOG)', color: '#3B82F6', bg: '#EBF5FF', icon: <SchoolIcon sx={{ color: '#3B82F6' }} /> },
    { title: 'Associate Professor', count: '2', note: '', color: '#F59E0B', bg: '#FEF3C7', icon: <BadgeIcon sx={{ color: '#F59E0B' }} /> },
    { title: 'Assistant Professor', count: '18', note: '', color: '#6366F1', bg: '#EEF2FF', icon: <LocalHospitalIcon sx={{ color: '#6366F1' }} /> },
    { title: 'Senior Resident', count: '6', note: '', color: '#8B5CF6', bg: '#F3E8FF', icon: <PersonIcon sx={{ color: '#8B5CF6' }} /> },
  ],
  'Department of Paediatrics': [
    { title: 'Associate Professor', count: '1', note: '', color: '#F59E0B', bg: '#FEF3C7', icon: <BadgeIcon sx={{ color: '#F59E0B' }} /> },
    { title: 'Assistant Professor', count: '2', note: '', color: '#6366F1', bg: '#EEF2FF', icon: <LocalHospitalIcon sx={{ color: '#6366F1' }} /> },
    { title: 'Senior Resident', count: '1', note: '', color: '#8B5CF6', bg: '#F3E8FF', icon: <PersonIcon sx={{ color: '#8B5CF6' }} /> },
  ],
  'Department of Anaesthesia': [
    { title: 'Professor', count: '1', note: '', color: '#3B82F6', bg: '#EBF5FF', icon: <SchoolIcon sx={{ color: '#3B82F6' }} /> },
    { title: 'Assistant Professor', count: '5', note: '', color: '#6366F1', bg: '#EEF2FF', icon: <LocalHospitalIcon sx={{ color: '#6366F1' }} /> },
    { title: 'Senior Resident', count: '1', note: '', color: '#8B5CF6', bg: '#F3E8FF', icon: <PersonIcon sx={{ color: '#8B5CF6' }} /> },
  ],
  'Department of Radiology': [
    { title: 'Associate Professor', count: '1', note: '', color: '#F59E0B', bg: '#FEF3C7', icon: <BadgeIcon sx={{ color: '#F59E0B' }} /> },
    { title: 'Assistant Professor', count: '1', note: '', color: '#6366F1', bg: '#EEF2FF', icon: <LocalHospitalIcon sx={{ color: '#6366F1' }} /> },
    { title: 'Senior Resident', count: '1', note: '', color: '#8B5CF6', bg: '#F3E8FF', icon: <PersonIcon sx={{ color: '#8B5CF6' }} /> },
  ],
  'Central Lab': [
    { title: 'Associate Professor of Pathology', count: '1', note: '(Deputed to DMER)', color: '#F59E0B', bg: '#FEF3C7', icon: <BadgeIcon sx={{ color: '#F59E0B' }} /> },
    { title: 'Associate Professor of Biochemistry', count: '1', note: '', color: '#3B82F6', bg: '#EBF5FF', icon: <BadgeIcon sx={{ color: '#3B82F6' }} /> },
    { title: 'Associate Professor of Microbiology', count: '1', note: '', color: '#6366F1', bg: '#EEF2FF', icon: <BadgeIcon sx={{ color: '#6366F1' }} /> },
  ],
  'Blood Bank': [
    { title: 'Assistant Professor', count: '1', note: '', color: '#6366F1', bg: '#EEF2FF', icon: <LocalHospitalIcon sx={{ color: '#6366F1' }} /> },
  ],
};

const DepartmentStaffAnalytics = () => {
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleSelectDept = (dept) => {
    setSelectedDept(dept);
    setIsExpanded(true);
  };

  const handleCardClick = (deptKey) => {
    if (selectedDept === deptKey && isExpanded) {
      setIsExpanded(false);
    } else {
      setSelectedDept(deptKey);
      setIsExpanded(true);
    }
  };

  // Helper to render designation breakdown boxes grid
  const renderBreakdownCards = (items) => (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: `repeat(${Math.min(items.length, 5)}, 1fr)`,
        },
        gap: 1.5,
        width: '100%',
      }}
    >
      {items.map((item, idx) => (
        <Paper
          key={idx}
          elevation={0}
          sx={{
            p: 1.8,
            borderRadius: '14px',
            backgroundColor: '#FAFAFC',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            height: '100%',
            transition: 'all 0.25s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
              borderColor: item.color,
            },
          }}
        >
          {/* Square Icon Container */}
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '10px',
              backgroundColor: item.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {item.icon}
          </Box>

          {/* Title & Count */}
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography
              variant="caption"
              sx={{
                color: '#64748B',
                fontWeight: 700,
                fontSize: '0.75rem',
                display: 'block',
                lineHeight: 1.2,
                mb: 0.3,
                fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              }}
            >
              {item.title}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.6, flexWrap: 'wrap' }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: '#1F2A44',
                  fontSize: '1.05rem',
                  lineHeight: 1,
                  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontVariantNumeric: 'lining-nums tabular-nums',
                }}
              >
                {item.count}
              </Typography>

              {item.note && (
                <Typography
                  variant="caption"
                  sx={{
                    color: item.color || '#3B82F6',
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  }}
                >
                  {item.note}
                </Typography>
              )}
            </Box>
          </Box>
        </Paper>
      ))}
    </Box>
  );

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        mb: 1,
        p: { xs: 2, sm: 2.5 },
        borderRadius: '20px',
        backgroundColor: '#FFFFFF',
        border: '1.5px solid rgba(192, 41, 143, 0.2)',
        boxShadow: '0 8px 30px rgba(31, 26, 77, 0.05)',
        width: '100%',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Top Header Bar with Title and Department Select Bar */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
          mb: 2.5,
          pb: 1.8,
          borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
        }}
      >
        {/* Left Title with Vertical Accent Line */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
          <Box
            sx={{
              width: '4px',
              height: '22px',
              backgroundColor: '#ED018F',
              borderRadius: '2px',
            }}
          />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: '#1F2A44',
              fontSize: { xs: '0.95rem', sm: '1.05rem' },
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            Department Staff Strength
          </Typography>
        </Box>

        {/* Right Department Selection Dropdown & Filter Symbol Click Handler */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: { xs: '100%', sm: 'auto' } }}>
          {/* Clickable Filter Symbol Icon */}
          <Tooltip title={isExpanded ? "Collapse staff breakdown" : "Click symbol to expand department staff breakdown"}>
            <IconButton
              onClick={handleToggleExpand}
              sx={{
                backgroundColor: isExpanded ? '#FDF0F7' : 'transparent',
                border: `1.5px solid ${isExpanded ? '#ED018F' : 'rgba(237, 1, 143, 0.3)'}`,
                borderRadius: '10px',
                p: '6px',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  backgroundColor: '#FDF0F7',
                  borderColor: '#ED018F',
                  transform: 'scale(1.05)',
                },
              }}
            >
              <FilterListIcon sx={{ color: '#ED018F', fontSize: 22 }} />
            </IconButton>
          </Tooltip>

          {/* Department Select Dropdown */}
          <FormControl size="small" sx={{ minWidth: 220, flex: { xs: 1, sm: 'none' } }}>
            <Select
              value={selectedDept}
              onChange={(e) => handleSelectDept(e.target.value)}
              sx={{
                borderRadius: '10px',
                backgroundColor: '#FAFAFC',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: '#1F2A44',
                fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                border: '1px solid rgba(192, 41, 143, 0.25)',
                '& .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
              }}
            >
              <MenuItem value="All Departments" sx={{ fontSize: '0.85rem', fontWeight: 600 }}>
                All Departments
              </MenuItem>
              {Object.keys(departmentBreakdownData).map((deptName) => (
                <MenuItem key={deptName} value={deptName} sx={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  {deptName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Expand/Collapse Chevron Button */}
          <IconButton
            onClick={handleToggleExpand}
            sx={{
              color: '#ED018F',
              backgroundColor: 'rgba(237, 1, 143, 0.05)',
              borderRadius: '10px',
              p: '6px',
              '&:hover': { backgroundColor: 'rgba(237, 1, 143, 0.12)' },
            }}
          >
            {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Box>
      </Box>

      {/* Overview Row - 6 Department Summary Cards (Clickable) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(6, 1fr)',
          },
          gap: 1.5,
          width: '100%',
          mb: isExpanded ? 2.5 : 0,
        }}
      >
        {departmentSummaryData.map((item) => {
          const isSelected = isExpanded && selectedDept === item.deptKey;
          return (
            <Paper
              key={item.deptKey}
              elevation={0}
              onClick={() => handleCardClick(item.deptKey)}
              sx={{
                p: 1.8,
                borderRadius: '14px',
                backgroundColor: isSelected ? '#FFFFFF' : '#FAFAFC',
                border: isSelected
                  ? '2px solid #3B82F6'
                  : '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: isSelected ? '0 4px 16px rgba(59, 130, 246, 0.2)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
                  borderColor: isSelected ? '#3B82F6' : item.color,
                },
              }}
            >
              {/* Square Icon Container */}
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  backgroundColor: item.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </Box>

              {/* Title & Count */}
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#64748B',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    display: 'block',
                    lineHeight: 1.2,
                    mb: 0.3,
                    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  }}
                >
                  {item.title}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.6, flexWrap: 'wrap' }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      color: '#1F2A44',
                      fontSize: '1.05rem',
                      lineHeight: 1,
                      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontVariantNumeric: 'lining-nums tabular-nums',
                    }}
                  >
                    {item.count}
                  </Typography>

                  {item.note && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: item.color,
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      }}
                    >
                      {item.note}
                    </Typography>
                  )}
                </Box>
              </Box>
            </Paper>
          );
        })}
      </Box>

      {/* Expanded Designation Breakdown Panel */}
      <Collapse in={isExpanded} timeout="auto" unmountOnExit>
        <Box
          sx={{
            pt: 2,
            borderTop: '1px dashed rgba(192, 41, 143, 0.25)',
          }}
        >
          {/* Expanded Panel Header */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  color: '#1F2A44',
                  fontSize: '0.88rem',
                  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                }}
              >
                {selectedDept === 'All Departments'
                  ? 'All Departments Detailed Staff Strength Breakdown'
                  : `${selectedDept} - Detailed Staff Strength Breakdown`}
              </Typography>
              <Chip
                label={
                  selectedDept === 'All Departments'
                    ? 'All 54 Staff'
                    : `${departmentSummaryData.find((d) => d.deptKey === selectedDept)?.count || 0} Staff`
                }
                size="small"
                sx={{
                  backgroundColor: '#FDF0F7',
                  color: '#ED018F',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  height: '22px',
                }}
              />
            </Box>

            <Button
              size="small"
              onClick={handleToggleExpand}
              sx={{
                color: '#ED018F',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'none',
                fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              }}
            >
              Hide Details
            </Button>
          </Box>

          {/* Breakdown Cards Display */}
          {selectedDept === 'All Departments' ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {Object.keys(departmentBreakdownData).map((deptKey) => {
                const summaryInfo = departmentSummaryData.find((d) => d.deptKey === deptKey);
                return (
                  <Box
                    key={deptKey}
                    sx={{
                      p: 1.5,
                      borderRadius: '16px',
                      backgroundColor: '#FAF9FC',
                      border: '1px solid rgba(0, 0, 0, 0.04)',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.2 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 800,
                          color: '#1F2A44',
                          fontSize: '0.85rem',
                          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                        }}
                      >
                        {deptKey}
                      </Typography>
                      <Chip
                        label={`${summaryInfo?.count || 0} Staff`}
                        size="small"
                        sx={{
                          backgroundColor: summaryInfo?.bg || '#FDF0F7',
                          color: summaryInfo?.color || '#ED018F',
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          height: '20px',
                        }}
                      />
                    </Box>
                    {renderBreakdownCards(departmentBreakdownData[deptKey])}
                  </Box>
                );
              })}
            </Box>
          ) : (
            renderBreakdownCards(departmentBreakdownData[selectedDept] || [])
          )}
        </Box>
      </Collapse>
    </Paper>
  );
};

export default DepartmentStaffAnalytics;

