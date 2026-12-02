// =================================================================================
// DUTY ROSTER WEBPAGE (src/pages/DutyRostersPage.jsx)
// - Staff Edit Mode (After Sign In): Auto-merges duplicate wards & features
//   larger, bold employee names arranged in attractive modular card blocks.
// - Public View (When Not Signed In): Original 3-Column Hospital Duty Directory.
// =================================================================================
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  Stack,
  TextField,
  Select,
  MenuItem,
  FormControl,
  Paper,
  Chip,
  IconButton,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CallIcon from '@mui/icons-material/Call';
import PregnantWomanIcon from '@mui/icons-material/PregnantWoman';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import SaveIcon from '@mui/icons-material/Save';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PeopleIcon from '@mui/icons-material/People';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PersonIcon from '@mui/icons-material/Person';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import EditIcon from '@mui/icons-material/Edit';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ERP_API_BASE_URL } from '../config';

// Custom Department Icons
import opIconImg from '../assets/op_icon.png';
import emergencyIconImg from '../assets/emergency_icon.png';

// Theme Hero Background Image
const HERO_BG =
  'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1600&q=80';

// Master Options for Duty Area
const DUTY_AREA_OPTIONS = [
  'day Duty',
  'Night Duty',
  'Emergency Duty',
  'On Call',
  'Morning Shift',
  'Evening Shift',
  'ICU Duty',
  'Casualty Duty',
];

// Reliable Helper to extract arrays from different ASP.NET / EF Core / wrapped response structures
const extractList = (raw) => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (raw.$values && Array.isArray(raw.$values)) return raw.$values;
  if (raw.data) {
    if (Array.isArray(raw.data)) return raw.data;
    if (raw.data.$values && Array.isArray(raw.data.$values)) return raw.data.$values;
    if (raw.data.wards && Array.isArray(raw.data.wards)) return raw.data.wards;
    if (raw.data.doctors && Array.isArray(raw.data.doctors)) return raw.data.doctors;
    if (raw.data.result && Array.isArray(raw.data.result)) return raw.data.result;
    if (raw.data.dutyRosters && Array.isArray(raw.data.dutyRosters)) return raw.data.dutyRosters;
  }
  if (raw.wards && Array.isArray(raw.wards)) return raw.wards;
  if (raw.doctors && Array.isArray(raw.doctors)) return raw.doctors;
  if (raw.result && Array.isArray(raw.result)) return raw.result;
  if (raw.dutyRosters && Array.isArray(raw.dutyRosters)) return raw.dutyRosters;
  return [];
};

// Helper for auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'accept': '*/*',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

// Ward Property Helpers
const getWardName = (w) => {
  if (!w) return '';
  if (typeof w === 'string') return w;
  return w.wardName || w.WardName || w.name || w.Name || w.ward_name || '';
};

const getWardId = (w) => {
  if (!w || typeof w === 'string') return null;
  return w.wardId ?? w.WardId ?? w.id ?? w.Id ?? null;
};

// Doctor Property Helpers
const getDoctorDisplayName = (doc) => {
  if (!doc) return '';
  if (typeof doc === 'string') return doc;
  const name =
    doc.employeeName ||
    doc.EmployeeName ||
    doc.doctorName ||
    doc.DoctorName ||
    doc.name ||
    doc.Name ||
    doc.fullName ||
    doc.FullName ||
    '';
  const desig = doc.designation || doc.Designation || doc.designationName || doc.DesignationName || '';
  if (name && desig) return `${name} (${desig})`;
  if (name) return name;
  return doc.label || String(doc.employeeId || doc.id || '');
};

const getDoctorId = (doc) => {
  if (!doc || typeof doc === 'string') return null;
  return doc.userId ?? doc.UserId ?? doc.employeeId ?? doc.EmployeeId ?? doc.id ?? doc.Id ?? doc.doctorId ?? doc.DoctorId ?? doc.value ?? null;
};

const getDoctorUserType = (doc) => {
  if (!doc || typeof doc === 'string') return null;
  return doc.userType || doc.UserType || doc.role || doc.Role || null;
};

const getLoggedInUserType = () => {
  try {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      const ut = user.userType || user.UserType || user.role || user.Role;
      if (ut) return ut;
    }
    const token = localStorage.getItem('token');
    if (token) {
      const parts = token.split('.');
      if (parts.length >= 2) {
        const base64Url = parts[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        const jwt = JSON.parse(jsonPayload);
        const jwtType =
          jwt.userType ||
          jwt.UserType ||
          jwt.role ||
          jwt['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ||
          jwt['role'] ||
          jwt['UserType'];
        if (jwtType) return jwtType;
      }
    }
  } catch (e) {}
  return 'Admin';
};

// Date Formatter Helper: formats Date string to ISO 8601 (matches Swagger backend API e.g. "2026-11-26T11:22:26.902Z")
const formatDutyDateToISO = (dutyDate) => {
  if (!dutyDate) return new Date().toISOString();
  if (typeof dutyDate === 'string' && dutyDate.includes('T')) return dutyDate;
  try {
    const parts = String(dutyDate).split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const now = new Date();
      const d = new Date(Date.UTC(year, month, day, now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds(), now.getMilliseconds()));
      return d.toISOString();
    }
    return new Date(dutyDate).toISOString();
  } catch (e) {
    return new Date().toISOString();
  }
};

const DutyRostersPage = () => {
  // Check login state
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  // Load rosters strictly from database (start empty, no hardcoded defaults)
  const [wardRosters, setWardRosters] = useState(() => {
    const saved = localStorage.getItem('customDutyRostersGrouped');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Clear out old mock defaults if present (e.g. mock OPD or old static rosters)
        const hasMock =
          Array.isArray(parsed) &&
          parsed.some(
            (w) =>
              w.wardName === 'Outpatient Department (OPD)' ||
              (w.employees && w.employees.some((e) => e.employeeName?.includes('Dr. Dheepikha')))
          );
        if (hasMock) {
          localStorage.removeItem('customDutyRostersGrouped');
          return [];
        }
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse custom duty rosters', e);
      }
    }
    return [];
  });

  const [notification, setNotification] = useState('');
  const [assigningId, setAssigningId] = useState(null); // empId or 'all'
  const [updatingId, setUpdatingId] = useState(null);   // empId being updated
  const [apiAlert, setApiAlert] = useState({ type: '', message: '' });

  // Add Ward Modal Dialog State
  const [openAddWardDialog, setOpenAddWardDialog] = useState(false);
  const [isCreatingWard, setIsCreatingWard] = useState(false);
  const [dialogError, setDialogError] = useState('');
  const [newWardForm, setNewWardForm] = useState({
    wardName: '',
    wardLocation: '',
  });

  // Dynamic Wards from GET /api/Login/ward/all (Authorized)
  const [apiWards, setApiWards] = useState([]);
  const [isLoadingWards, setIsLoadingWards] = useState(false);

  // Fetch all wards from Authorized API: GET /api/Login/ward/all
  const fetchAllWards = async () => {
    setIsLoadingWards(true);
    try {
      const res = await fetch(`${ERP_API_BASE_URL}/api/Login/ward/all`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });

      if (res.ok) {
        const data = await res.json();
        const list = extractList(data);
        if (Array.isArray(list)) {
          setApiWards(list);
        }
      }
    } catch (err) {
      console.error('Failed to fetch wards from GET /api/Login/ward/all:', err);
    } finally {
      setIsLoadingWards(false);
    }
  };

  // Dynamic Doctors from GET /api/Login/duty-roster/doctors-dropdown (Authorized)
  const [apiDoctors, setApiDoctors] = useState([]);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(false);

  // Fetch all doctors from Authorized API: GET /api/Login/duty-roster/doctors-dropdown
  const fetchDoctorsDropdown = async () => {
    setIsLoadingDoctors(true);
    try {
      const res = await fetch(`${ERP_API_BASE_URL}/api/Login/duty-roster/doctors-dropdown`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });

      if (res.ok) {
        const data = await res.json();
        const list = extractList(data);
        if (Array.isArray(list)) {
          setApiDoctors(list);
        }
      }
    } catch (err) {
      console.error('Failed to fetch doctors from GET /api/Login/duty-roster/doctors-dropdown:', err);
    } finally {
      setIsLoadingDoctors(false);
    }
  };

  // Public Duty Rosters from GET /api/Login/duty-roster/today (Unauthorized) & GET /api/Login/duty-roster/all
  const [publicDutyRosters, setPublicDutyRosters] = useState(null);
  const [todayDutyDate, setTodayDutyDate] = useState('');
  const [isLoadingPublicRosters, setIsLoadingPublicRosters] = useState(false);

  // Transform live API duty roster items to grouped staff edit rosters
  const transformApiToGroupedStaffRosters = (list) => {
    if (!Array.isArray(list) || list.length === 0) return [];
    const grouped = new Map();

    list.forEach((item, index) => {
      const wardId = item.wardId || item.WardId || index + 1;
      const wardName =
        item.wardName ||
        item.WardName ||
        item.ward?.wardName ||
        `Ward ${wardId}`;

      const empId = item.userId || item.UserId || item.employeeId || item.EmployeeId || index + 1;
      const empName =
        item.userName ||
        item.UserName ||
        item.employeeName ||
        item.EmployeeName ||
        item.doctorName ||
        item.DoctorName ||
        item.name ||
        `Doctor #${empId}`;

      const phone =
        item.phone ||
        item.Phone ||
        item.phoneNumber ||
        item.PhoneNumber ||
        item.mobile ||
        '044-2595 1888';

      const dutyArea = item.dutyArea || item.DutyArea || 'day Duty';
      const dutyLocation = item.dutyLocation || item.DutyLocation || item.location || 'OP Room 1';
      const dutyDate = item.dutyDate || item.DutyDate || item.date || item.Date || (item.createdDate ? String(item.createdDate).split('T')[0] : new Date().toISOString().split('T')[0]);
      const rosterId = item.id || item.rosterId || item.dutyRosterId || item.DutyRosterId;

      const employeeObj = {
        id: rosterId || Date.now() + Math.random(),
        rosterId: rosterId,
        userId: empId,
        employeeId: empId,
        userType: item.userType || item.UserType || 'Employee',
        employeeName: empName,
        phone: phone,
        dutyArea: dutyArea,
        dutyLocation: dutyLocation,
        dutyDate: dutyDate,
        roomNo: dutyLocation,
        location: dutyLocation,
      };

      if (grouped.has(wardName)) {
        grouped.get(wardName).employees.push(employeeObj);
      } else {
        grouped.set(wardName, {
          id: Date.now() + index,
          wardId: wardId,
          wardName: wardName,
          employees: [employeeObj],
        });
      }
    });

    return Array.from(grouped.values());
  };

  // Transform live API duty roster items to grouped public display sections
  const transformApiDutyRostersToPublicSections = (apiRosters) => {
    if (!Array.isArray(apiRosters) || apiRosters.length === 0) return null;
    const grouped = new Map();

    apiRosters.forEach((item, index) => {
      const wardName =
        item.wardName ||
        item.WardName ||
        item.ward?.wardName ||
        item.wardNameString ||
        `Ward ${item.wardId || index + 1}`;

      const doctorName =
        item.userName ||
        item.UserName ||
        item.employeeName ||
        item.EmployeeName ||
        item.doctorName ||
        item.DoctorName ||
        item.employee?.employeeName ||
        item.name ||
        `Doctor #${item.userId || item.employeeId || index + 1}`;

      const phone =
        item.phone ||
        item.Phone ||
        item.phoneNumber ||
        item.PhoneNumber ||
        item.mobile ||
        item.mobileNumber ||
        item.contactNumber ||
        item.employee?.phone ||
        '044-2595 1888';

      const locationStr = item.dutyLocation || item.DutyLocation || item.location || '';
      const areaStr = item.dutyArea || item.DutyArea || '';
      const room = locationStr && areaStr && locationStr.toLowerCase() !== areaStr.toLowerCase()
        ? `${locationStr} (${areaStr})`
        : locationStr || areaStr || item.roomNo || 'Hospital Ward';

      const doctorObj = {
        id: item.dutyRosterId || item.id || item.rosterId || `doc-${index}`,
        name: doctorName,
        phone: phone,
        room: room,
        dutyArea: item.dutyArea || item.DutyArea || 'DUTY PHYSICIAN',
      };

      if (grouped.has(wardName)) {
        grouped.get(wardName).doctors.push(doctorObj);
      } else {
        const isOp = wardName.toLowerCase().includes('op') || wardName.toLowerCase().includes('outpatient');
        const isLabour = wardName.toLowerCase().includes('labour') || wardName.toLowerCase().includes('lw') || wardName.toLowerCase().includes('antenatal') || wardName.toLowerCase().includes('postnatal');
        const isEmergency = wardName.toLowerCase().includes('emergency') || wardName.toLowerCase().includes('casualty') || wardName.toLowerCase().includes('icu');

        const themeColor = isLabour ? '#ED018F' : isEmergency ? '#991B70' : '#3D1856';
        const buttonGradient = isLabour
          ? 'linear-gradient(135deg, #C0298F 0%, #ED018F 100%)'
          : isEmergency
          ? 'linear-gradient(135deg, #2A0F3D 0%, #991B70 100%)'
          : 'linear-gradient(135deg, #3D1856 0%, #5E2880 100%)';

        const customIcon = isOp ? opIconImg : isEmergency ? emergencyIconImg : null;

        grouped.set(wardName, {
          id: `ward-sec-${item.wardId || index}`,
          fullName: wardName,
          themeColor,
          softBg: `${themeColor}14`,
          buttonGradient,
          customIcon,
          icon: !customIcon && isLabour ? <PregnantWomanIcon sx={{ fontSize: 64 }} /> : null,
          doctors: [doctorObj],
        });
      }
    });

    return Array.from(grouped.values());
  };

  // Transform wardRosters (localStorage / staff edit state) to public sections as fallback
  const transformWardRostersToPublicSections = (rosters) => {
    if (!Array.isArray(rosters) || rosters.length === 0) return [];

    return rosters.map((ward, idx) => {
      const isOp = ward.wardName.toLowerCase().includes('op') || ward.wardName.toLowerCase().includes('outpatient');
      const isLabour = ward.wardName.toLowerCase().includes('labour') || ward.wardName.toLowerCase().includes('lw') || ward.wardName.toLowerCase().includes('antenatal') || ward.wardName.toLowerCase().includes('postnatal');
      const isEmergency = ward.wardName.toLowerCase().includes('emergency') || ward.wardName.toLowerCase().includes('casualty') || ward.wardName.toLowerCase().includes('icu');

      const themeColor = isLabour ? '#ED018F' : isEmergency ? '#991B70' : '#3D1856';
      const buttonGradient = isLabour
        ? 'linear-gradient(135deg, #C0298F 0%, #ED018F 100%)'
        : isEmergency
        ? 'linear-gradient(135deg, #2A0F3D 0%, #991B70 100%)'
        : 'linear-gradient(135deg, #3D1856 0%, #5E2880 100%)';

      const customIcon = isOp ? opIconImg : isEmergency ? emergencyIconImg : null;

      return {
        id: ward.id || `ward-sec-${idx}`,
        fullName: ward.wardName,
        themeColor,
        softBg: `${themeColor}14`,
        buttonGradient,
        customIcon,
        icon: !customIcon && isLabour ? <PregnantWomanIcon sx={{ fontSize: 64 }} /> : null,
        doctors: (ward.employees || []).map((emp, empIdx) => ({
          id: emp.id || `doc-${empIdx}`,
          name: emp.employeeName || 'Doctor',
          phone: emp.phone || '044-2595 1888',
          room: emp.dutyLocation || emp.roomNo || emp.location || 'Hospital Ward',
          dutyArea: emp.dutyArea || 'Duty',
        })),
      };
    });
  };

  // Fetch today's assigned duty rosters (Unauthorized API: GET /api/Login/duty-roster/today)
  const fetchAllDutyRosters = async () => {
    setIsLoadingPublicRosters(true);
    try {
      // 1. Fetch from Unauthorized Endpoint: GET /api/Login/duty-roster/today
      let todayList = [];
      try {
        const todayRes = await fetch(`${ERP_API_BASE_URL}/api/Login/duty-roster/today`, {
          method: 'GET',
          headers: {
            'accept': '*/*',
          },
        });

        if (todayRes.ok) {
          const todayData = await todayRes.json();
          if (todayData.dutyDate) {
            setTodayDutyDate(todayData.dutyDate);
          }
          todayList = extractList(todayData);
        }
      } catch (errToday) {
        console.warn('GET /api/Login/duty-roster/today attempt failed:', errToday);
      }

      // 2. If today's API returned data, use it for public display and staff edit
      if (Array.isArray(todayList) && todayList.length > 0) {
        const transformed = transformApiDutyRostersToPublicSections(todayList);
        if (transformed && transformed.length > 0) {
          setPublicDutyRosters(transformed);
        }

        const groupedStaff = transformApiToGroupedStaffRosters(todayList);
        if (groupedStaff.length > 0) {
          setWardRosters((prev) => (prev.length === 0 ? groupedStaff : prev));
        }
      } else {
        // Fallback to GET /api/Login/duty-roster/all
        const res = await fetch(`${ERP_API_BASE_URL}/api/Login/duty-roster/all`, {
          method: 'GET',
          headers: getAuthHeaders(),
        });

        if (res.ok) {
          const data = await res.json();
          const list = extractList(data);

          if (Array.isArray(list) && list.length > 0) {
            const transformed = transformApiDutyRostersToPublicSections(list);
            if (transformed && transformed.length > 0) {
              setPublicDutyRosters(transformed);
            }

            const groupedStaff = transformApiToGroupedStaffRosters(list);
            if (groupedStaff.length > 0) {
              setWardRosters((prev) => (prev.length === 0 ? groupedStaff : prev));
            }
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch duty rosters:', err);
    } finally {
      setIsLoadingPublicRosters(false);
    }
  };

  useEffect(() => {
    fetchAllWards();
    fetchDoctorsDropdown();
    fetchAllDutyRosters();
  }, []);

  // Compute dynamic doctor options list strictly from API (Zero mock defaults)
  const doctorOptionsList = useMemo(() => {
    return Array.from(new Set(apiDoctors.map(getDoctorDisplayName).filter(Boolean)));
  }, [apiDoctors]);

  // Compute dynamic employee ID and userType map strictly from API
  const { dynamicEmployeeIdMap, dynamicUserTypeMap } = useMemo(() => {
    const idMap = {};
    const typeMap = {};
    apiDoctors.forEach((doc) => {
      const name = getDoctorDisplayName(doc);
      const id = getDoctorId(doc);
      const userType = getDoctorUserType(doc);
      if (name) {
        if (id != null) idMap[name] = Number(id);
        if (userType) typeMap[name] = userType;
      }
      const rawName = doc.employeeName || doc.EmployeeName || doc.doctorName || doc.DoctorName || doc.name;
      if (rawName) {
        if (id != null) idMap[rawName] = Number(id);
        if (userType) typeMap[rawName] = userType;
      }
      if (id != null && userType) {
        typeMap[Number(id)] = userType;
        typeMap[String(id)] = userType;
      }
    });
    return { dynamicEmployeeIdMap: idMap, dynamicUserTypeMap: typeMap };
  }, [apiDoctors]);

  // Auto-synchronize doctor userType from dynamic API data and logged-in user token
  useEffect(() => {
    if (apiDoctors.length > 0) {
      setWardRosters((prevRosters) => {
        let changed = false;
        const updated = prevRosters.map((ward) => ({
          ...ward,
          employees: ward.employees.map((emp) => {
            const correctType =
              dynamicUserTypeMap[emp.employeeName] ||
              dynamicUserTypeMap[emp.userId] ||
              dynamicUserTypeMap[emp.employeeId] ||
              getLoggedInUserType();
            if (correctType && emp.userType !== correctType) {
              changed = true;
              return { ...emp, userType: correctType };
            }
            return emp;
          }),
        }));
        if (changed) {
          localStorage.setItem('customDutyRostersGrouped', JSON.stringify(updated));
          return updated;
        }
        return prevRosters;
      });
    }
  }, [apiDoctors, dynamicUserTypeMap]);

  // Compute dynamic ward options list strictly from API (Zero mock defaults)
  const wardOptionsList = useMemo(() => {
    return Array.from(new Set(apiWards.map(getWardName).filter(Boolean)));
  }, [apiWards]);

  // Compute dynamic ward ID map strictly from API
  const dynamicWardIdMap = useMemo(() => {
    const map = {};
    apiWards.forEach((w) => {
      const name = getWardName(w);
      const id = getWardId(w);
      if (name && id != null) {
        map[name] = Number(id);
      }
    });
    return map;
  }, [apiWards]);

  const saveAll = (data, message = 'Schedule updated and saved successfully!') => {
    setWardRosters(data);
    localStorage.setItem('customDutyRostersGrouped', JSON.stringify(data));
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  // Assign Duty API Handler (POST /api/Login/duty-roster/assign)
  const handleAssignDuty = async (ward, emp) => {
    setAssigningId(emp.id);
    setApiAlert({ type: '', message: '' });

    try {
      const token = localStorage.getItem('token');
      const userId = Number(emp.userId || emp.employeeId || dynamicEmployeeIdMap[emp.employeeName] || 1);
      const userType =
        dynamicUserTypeMap[emp.employeeName] ||
        dynamicUserTypeMap[userId] ||
        (emp.userType && emp.userType !== 'Employee' ? emp.userType : null) ||
        getLoggedInUserType() ||
        'Admin';
      const wardId = Number(ward.wardId || dynamicWardIdMap[ward.wardName] || ward.id || 1);
      const dutyArea = emp.dutyArea || 'day Duty';
      const dutyLocation = emp.dutyLocation || emp.roomNo || emp.location || 'OP Room 1';
      const dutyDate = formatDutyDateToISO(emp.dutyDate);

      const payload = {
        userId,
        userType,
        wardId,
        dutyArea,
        dutyLocation,
        dutyDate,
      };

      const res = await fetch(`${ERP_API_BASE_URL}/api/Login/duty-roster/assign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': '*/*',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.status) {
        const successMsg = data.message || `Doctor duty assigned successfully.`;
        setApiAlert({
          type: 'success',
          message: `${successMsg} (${emp.employeeName} -> ${ward.wardName})`,
        });
        saveAll(wardRosters, successMsg);
        fetchAllDutyRosters();
      } else {
        setApiAlert({
          type: 'error',
          message: data.message || 'Failed to assign duty. Please check parameters.',
        });
      }
    } catch (err) {
      setApiAlert({
        type: 'error',
        message: err.message || 'Cannot reach API server. Please check backend connection.',
      });
    } finally {
      setAssigningId(null);
    }
  };

  // Update Duty API Handler (PUT /api/Login/duty-roster/update/{id})
  const handleUpdateDuty = async (ward, emp) => {
    setUpdatingId(emp.id);
    setApiAlert({ type: '', message: '' });

    try {
      const token = localStorage.getItem('token');
      const rosterId = Number(emp.rosterId || emp.dutyRosterId || emp.userId || emp.employeeId || dynamicEmployeeIdMap[emp.employeeName] || 1);
      const userId = Number(emp.userId || emp.employeeId || dynamicEmployeeIdMap[emp.employeeName] || 1);
      const userType =
        dynamicUserTypeMap[emp.employeeName] ||
        dynamicUserTypeMap[userId] ||
        (emp.userType && emp.userType !== 'Employee' ? emp.userType : null) ||
        getLoggedInUserType() ||
        'Admin';
      const wardId = Number(ward.wardId || dynamicWardIdMap[ward.wardName] || ward.id || 1);
      const dutyArea = emp.dutyArea || 'Day Duty';
      const dutyLocation = emp.dutyLocation || emp.roomNo || emp.location || 'OP Room 1';
      const dutyDate = formatDutyDateToISO(emp.dutyDate);

      const payload = {
        userId,
        userType,
        wardId,
        dutyArea,
        dutyLocation,
        dutyDate,
      };

      const res = await fetch(`${ERP_API_BASE_URL}/api/Login/duty-roster/update/${rosterId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'accept': '*/*',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.status) {
        const successMsg = data.message || 'Duty updated successfully.';
        setApiAlert({
          type: 'success',
          message: `${successMsg} (Roster ID #${rosterId}: ${emp.employeeName})`,
        });
        saveAll(wardRosters, successMsg);
        fetchAllDutyRosters();
      } else {
        setApiAlert({
          type: 'error',
          message: data.message || 'Failed to update duty. Please check parameters.',
        });
      }
    } catch (err) {
      setApiAlert({
        type: 'error',
        message: err.message || 'Cannot reach API server. Please check backend connection.',
      });
    } finally {
      setUpdatingId(null);
    }
  };

  // Assign All Duties to Backend
  const handleSaveAndAssignAll = async () => {
    setAssigningId('all');
    setApiAlert({ type: '', message: '' });

    try {
      const token = localStorage.getItem('token');
      let successCount = 0;
      let lastMsg = '';

      for (const ward of wardRosters) {
        for (const emp of ward.employees) {
          const uId = Number(emp.userId || emp.employeeId || dynamicEmployeeIdMap[emp.employeeName] || 1);
          const uType =
            dynamicUserTypeMap[emp.employeeName] ||
            dynamicUserTypeMap[uId] ||
            (emp.userType && emp.userType !== 'Employee' ? emp.userType : null) ||
            getLoggedInUserType() ||
            'Admin';
          const dutyDate = formatDutyDateToISO(emp.dutyDate);
          const payload = {
            userId: uId,
            userType: uType,
            wardId: Number(ward.wardId || dynamicWardIdMap[ward.wardName] || ward.id || 1),
            dutyArea: emp.dutyArea || 'day Duty',
            dutyLocation: emp.dutyLocation || emp.roomNo || emp.location || 'OP Room 1',
            dutyDate,
          };

          const res = await fetch(`${ERP_API_BASE_URL}/api/Login/duty-roster/assign`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'accept': '*/*',
              ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            },
            body: JSON.stringify(payload),
          });

          if (res.ok) {
            const data = await res.json();
            if (data.status) {
              successCount++;
              lastMsg = data.message;
            }
          }
        }
      }

      saveAll(wardRosters, lastMsg || `All ${successCount} doctor duties assigned successfully!`);
      fetchAllDutyRosters();
      setApiAlert({
        type: 'success',
        message: lastMsg || `All ${successCount} doctor duties assigned successfully!`,
      });
    } catch (err) {
      setApiAlert({
        type: 'error',
        message: err.message || 'Error occurred while assigning duties to server.',
      });
    } finally {
      setAssigningId(null);
    }
  };

  // 1. AUTO-MERGE WARD CHANGE: If user selects an existing ward, automatically merge!
  const handleWardChange = (currentWardId, selectedWardName) => {
    const wardId = dynamicWardIdMap[selectedWardName] || currentWardId;

    // Check if another ward already has this name
    const existingIndex = wardRosters.findIndex(
      (w) => w.id !== currentWardId && w.wardName === selectedWardName
    );

    if (existingIndex !== -1) {
      // Duplicate selected -> merge employees into the existing ward!
      const currentWard = wardRosters.find((w) => w.id === currentWardId);
      const employeesToMerge = currentWard ? currentWard.employees : [];

      const updated = wardRosters
        .map((w, idx) => {
          if (idx === existingIndex) {
            return {
              ...w,
              wardId,
              employees: [...w.employees, ...employeesToMerge],
            };
          }
          return w;
        })
        .filter((w) => w.id !== currentWardId); // Remove the duplicate block

      saveAll(updated, `Staff automatically merged into existing ${selectedWardName}!`);
      return;
    }

    // Normal Ward Rename
    const updated = wardRosters.map((w) =>
      w.id === currentWardId ? { ...w, wardName: selectedWardName, wardId } : w
    );
    saveAll(updated);
  };

  // 2. "How Many Employees?" Stepper / Counter
  const handleEmployeeCountChange = (wardId, newCount) => {
    const count = Math.max(1, Math.min(20, newCount));
    const defaultDoctorName = doctorOptionsList[0] || '';
    const defaultDoctorId = defaultDoctorName ? dynamicEmployeeIdMap[defaultDoctorName] || 1 : 1;

    const updated = wardRosters.map((ward) => {
      if (ward.id !== wardId) return ward;
      let currentEmps = [...ward.employees];
      if (count > currentEmps.length) {
        const diff = count - currentEmps.length;
        for (let i = 0; i < diff; i++) {
          currentEmps.push({
            id: Date.now() + Math.random(),
            employeeId: defaultDoctorId,
            employeeName: defaultDoctorName,
            dutyArea: 'day Duty',
            dutyDate: new Date().toISOString().split('T')[0],
            dutyLocation: 'OP Room 1',
            location: '',
            roomNo: '',
          });
        }
      } else if (count < currentEmps.length) {
        currentEmps = currentEmps.slice(0, count);
      }
      return { ...ward, employees: currentEmps };
    });
    saveAll(updated);
  };

  // 3. Add Staff Directly to Ward
  const handleAddEmployeeDirect = (wardId) => {
    const defaultDoctorName = doctorOptionsList[0] || '';
    const defaultDoctorId = defaultDoctorName ? dynamicEmployeeIdMap[defaultDoctorName] || 1 : 1;
    const defaultDoctorType = defaultDoctorName
      ? dynamicUserTypeMap[defaultDoctorName] || dynamicUserTypeMap[defaultDoctorId] || getLoggedInUserType() || 'Admin'
      : getLoggedInUserType() || 'Admin';

    const updated = wardRosters.map((ward) => {
      if (ward.id !== wardId) return ward;
      return {
        ...ward,
        employees: [
          ...ward.employees,
          {
            id: Date.now() + Math.random(),
            userId: defaultDoctorId,
            employeeId: defaultDoctorId,
            userType: defaultDoctorType,
            employeeName: defaultDoctorName,
            dutyArea: 'day Duty',
            dutyDate: new Date().toISOString().split('T')[0],
            dutyLocation: 'OP Room 1',
            location: '',
            roomNo: '',
          },
        ],
      };
    });
    saveAll(updated);
  };

  // 4. Update Employee fields
  const handleEmployeeFieldChange = (wardId, empId, field, value) => {
    const updated = wardRosters.map((ward) => {
      if (ward.id !== wardId) return ward;
      const emps = ward.employees.map((emp) => {
        if (emp.id === empId) {
          const updatedEmp = { ...emp, [field]: value };
          if (field === 'employeeName') {
            const mappedId = dynamicEmployeeIdMap[value] || emp.userId || emp.employeeId || 1;
            const mappedType =
              dynamicUserTypeMap[value] ||
              dynamicUserTypeMap[mappedId] ||
              getLoggedInUserType() ||
              'Admin';
            updatedEmp.userId = mappedId;
            updatedEmp.employeeId = mappedId;
            updatedEmp.userType = mappedType;
          }
          return updatedEmp;
        }
        return emp;
      });
      return { ...ward, employees: emps };
    });
    saveAll(updated);
  };

  // 5. Delete an individual employee block
  const handleDeleteEmployee = (wardId, empId) => {
    const defaultDoctorName = doctorOptionsList[0] || '';
    const defaultDoctorId = defaultDoctorName ? dynamicEmployeeIdMap[defaultDoctorName] || 1 : 1;

    const updated = wardRosters.map((ward) => {
      if (ward.id !== wardId) return ward;
      const filtered = ward.employees.filter((emp) => emp.id !== empId);
      if (filtered.length === 0) {
        filtered.push({
          id: Date.now(),
          employeeId: defaultDoctorId,
          employeeName: defaultDoctorName,
          dutyArea: 'day Duty',
          location: '',
          roomNo: '',
        });
      }
      return { ...ward, employees: filtered };
    });
    saveAll(updated);
  };

  // 6. Delete entire Ward
  const handleDeleteWard = (wardId) => {
    const updated = wardRosters.filter((w) => w.id !== wardId);
    saveAll(updated);
  };

  // 7. Add New Ward Section - Instantly appends another Ward Group Box to the page
  const handleAddNewWard = () => {
    // 1. Pick the next ward from wardOptionsList that is not currently added
    const activeWardNames = new Set(wardRosters.map((w) => w.wardName));
    const nextUnusedWardName =
      wardOptionsList.find((name) => !activeWardNames.has(name)) ||
      (wardOptionsList.length > 0
        ? wardOptionsList[wardRosters.length % wardOptionsList.length]
        : `Ward Section #${wardRosters.length + 1}`);

    const nextWardId = Number(dynamicWardIdMap[nextUnusedWardName] || (wardRosters.length + 1));

    // 2. Default doctor from dynamic API list
    const defaultDoctorName = doctorOptionsList[0] || '';
    const defaultDoctorId = defaultDoctorName ? dynamicEmployeeIdMap[defaultDoctorName] || 1 : 1;
    const defaultDoctorType = defaultDoctorName
      ? dynamicUserTypeMap[defaultDoctorName] || dynamicUserTypeMap[defaultDoctorId] || getLoggedInUserType() || 'Admin'
      : getLoggedInUserType() || 'Admin';

    // 3. Create the new Ward Group Box object
    const newWard = {
      id: Date.now(),
      wardId: nextWardId,
      wardName: nextUnusedWardName,
      wardLocation: '',
      employees: [
        {
          id: Date.now() + 1,
          employeeName: defaultDoctorName,
          userId: defaultDoctorId,
          employeeId: defaultDoctorId,
          userType: defaultDoctorType,
          dutyArea: 'day Duty',
          dutyDate: new Date().toISOString().split('T')[0],
          dutyLocation: 'OP Room 1',
          roomNo: 'OP Room 1',
          location: 'OP Room 1',
        },
      ],
    };

    const updated = [...wardRosters, newWard];
    saveAll(updated, `New Ward Group "${nextUnusedWardName}" added!`);
    setNotification(`New Ward Group "${nextUnusedWardName}" added. Select ward name from dropdown.`);
    setTimeout(() => setNotification(''), 3000);
  };

  // Opens Dialog to create a brand new Ward in the server database (POST /api/Login/ward/add)
  const handleOpenCreateWardDialog = () => {
    setNewWardForm({
      wardName: '',
      wardLocation: '',
    });
    setDialogError('');
    setOpenAddWardDialog(true);
  };

  // Submit Handler: calls POST /api/Login/ward/add
  const handleCreateWardSubmit = async (e) => {
    if (e) e.preventDefault();

    const enteredWardName = newWardForm.wardName.trim();
    if (!enteredWardName) {
      setDialogError('Please enter a valid Ward Name.');
      return;
    }

    const wardLocation = newWardForm.wardLocation?.trim() || '';
    const payload = {
      wardName: enteredWardName,
      wardLocation: wardLocation,
    };

    setIsCreatingWard(true);
    setDialogError('');

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${ERP_API_BASE_URL}/api/Login/ward/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': '*/*',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && (data.status || res.status === 200 || res.status === 201)) {
        const defaultDoctorName = doctorOptionsList[0] || '';
        const defaultDoctorId = defaultDoctorName ? dynamicEmployeeIdMap[defaultDoctorName] || 1 : 1;

        const assignedWardId =
          data.data?.wardId ||
          data.data?.id ||
          data.wardId ||
          data.id ||
          dynamicWardIdMap[enteredWardName] ||
          (wardRosters.length + 1);

        const newWard = {
          id: Date.now(),
          wardId: Number(assignedWardId),
          wardName: enteredWardName,
          wardLocation: wardLocation,
          employees: [
            {
              id: Date.now() + 1,
              employeeName: defaultDoctorName,
              employeeId: defaultDoctorId,
              dutyArea: 'day Duty',
              dutyDate: new Date().toISOString().split('T')[0],
              dutyLocation: wardLocation || 'Room 1',
              roomNo: wardLocation || 'Room 1',
              location: wardLocation || 'Room 1',
            },
          ],
        };

        const updated = [...wardRosters, newWard];
        const successMsg = data.message || `Ward "${enteredWardName}" added successfully!`;
        saveAll(updated, successMsg);
        fetchAllWards();
        fetchAllDutyRosters();
        setApiAlert({
          type: 'success',
          message: successMsg,
        });
        setOpenAddWardDialog(false);
      } else {
        setDialogError(data.message || 'Failed to add ward via API. Please check parameters.');
      }
    } catch (err) {
      setDialogError(err.message || 'Cannot reach API server. Please check backend connection.');
    } finally {
      setIsCreatingWard(false);
    }
  };

  // Fallback to add ward locally if API is offline
  const handleAddWardLocallyFallback = () => {
    const enteredWardName = newWardForm.wardName.trim();
    if (!enteredWardName) {
      setDialogError('Please enter a valid Ward Name.');
      return;
    }

    const defaultDoctorName = doctorOptionsList[0] || '';
    const defaultDoctorId = defaultDoctorName ? dynamicEmployeeIdMap[defaultDoctorName] || 1 : 1;

    const wardId = Number(dynamicWardIdMap[enteredWardName] || (wardRosters.length + 1));
    const wardLocation = newWardForm.wardLocation?.trim() || 'Main Hospital Block';

    const newWard = {
      id: Date.now(),
      wardId,
      wardName: enteredWardName,
      wardLocation,
      employees: [
        {
          id: Date.now() + 1,
          employeeName: defaultDoctorName,
          employeeId: defaultDoctorId,
          dutyArea: 'day Duty',
          dutyDate: new Date().toISOString().split('T')[0],
          dutyLocation: wardLocation,
          roomNo: wardLocation,
          location: wardLocation,
        },
      ],
    };

    const updated = [...wardRosters, newWard];
    saveAll(updated, `Ward "${enteredWardName}" added locally!`);
    setOpenAddWardDialog(false);
  };

  // Dynamic sections displayed to public (not logged in)
  const displayedPublicSections = useMemo(() => {
    if (publicDutyRosters && publicDutyRosters.length > 0) {
      return publicDutyRosters;
    }
    if (wardRosters && wardRosters.length > 0) {
      return transformWardRostersToPublicSections(wardRosters);
    }
    return [];
  }, [publicDutyRosters, wardRosters]);

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <Navbar />

      {/* =====================================================================
          VIEW A: LOGGED IN USER (PROPERLY ARRANGED & ATTRACTIVE ROSTER MANAGER)
          ===================================================================== */}
      {isLoggedIn ? (
        <Box sx={{ pt: { xs: 7, md: 8 }, backgroundColor: '#F8F7FB', flex: 1, pb: 8 }}>
          {/* Top Hero Header Banner with Picture */}
          <Box
            sx={{
              position: 'relative',
              py: { xs: 2.2, md: 2.8 },
              px: { xs: 2.5, sm: 4, md: 6 },
              background: 'linear-gradient(135deg, rgba(162, 50, 126, 0.92) 0%, rgba(188, 44, 140, 0.88) 100%)',
              color: '#1F2A44',
              textAlign: 'center',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(162, 50, 126, 0.2)',
              mb: 4,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `url(${HERO_BG})`,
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
                DUTY ROSTERS MANAGEMENT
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
                  letterSpacing: '0.02em',
                }}
              >
                <Link to="/" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                  HOME
                </Link>
                <Box component="span" sx={{ opacity: 0.85 }}>›</Box>
                <Box component="span" sx={{ color: '#FFFFFF', fontWeight: 800 }}>
                  DUTY ROSTERS MANAGEMENT
                </Box>
              </Typography>
            </Container>
          </Box>

          <Container maxWidth="xl">
            {/* Header Title Box */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, md: 3 },
                mb: 3.5,
                borderRadius: '20px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #EBE7F1',
                boxShadow: '0 8px 24px rgba(61, 24, 86, 0.05)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2,
              }}
            >
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontWeight: 700,
                      color: '#1F2A44',
                      fontSize: { xs: '1.4rem', sm: '1.75rem' },
                    }}
                  >
                    Duty Rosters Management
                  </Typography>
                  <Chip
                    label="Staff Edit Mode"
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(237, 1, 143, 0.12)',
                      color: '#ED018F',
                      fontWeight: 800,
                      fontSize: '0.72rem',
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: '#5C5A66' }}>
                  Doctors and staff are automatically grouped under their respective wards. Selecting an existing ward merges employees instantly.
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Chip
                  icon={<LocalHospitalIcon sx={{ fontSize: 18 }} />}
                  label={`${wardRosters.length} Active Wards`}
                  sx={{
                    backgroundColor: '#FAF8FC',
                    border: '1px solid #E5E1EE',
                    fontWeight: 700,
                    color: '#3D1856',
                  }}
                />
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={handleAddNewWard}
                  sx={{
                    borderRadius: '50px',
                    background: 'linear-gradient(135deg, #C0298F 0%, #ED018F 100%)',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    textTransform: 'none',
                    px: 2.5,
                    py: 0.8,
                    boxShadow: '0 4px 14px rgba(237, 1, 143, 0.25)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #A02075 0%, #C0298F 100%)',
                    },
                  }}
                >
                  + Add Ward Section
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={handleOpenCreateWardDialog}
                  title="Register a completely new ward in database"
                  sx={{
                    borderRadius: '50px',
                    borderColor: 'rgba(61, 24, 86, 0.2)',
                    color: '#3D1856',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    textTransform: 'none',
                    px: 2,
                    py: 0.8,
                    '&:hover': {
                      borderColor: '#C0298F',
                      backgroundColor: 'rgba(192, 41, 143, 0.04)',
                    },
                  }}
                >
                  + Create New Ward (DB)
                </Button>
              </Box>
            </Paper>

            {/* Notification Alert */}
            {notification && (
              <Alert
                icon={<CheckCircleIcon fontSize="inherit" />}
                severity="success"
                sx={{ mb: 3, borderRadius: '14px', fontWeight: 600 }}
              >
                {notification}
              </Alert>
            )}

            {/* API Result Alert */}
            {apiAlert.message && (
              <Alert
                severity={apiAlert.type || 'info'}
                onClose={() => setApiAlert({ type: '', message: '' })}
                sx={{ mb: 3, borderRadius: '14px', fontWeight: 600 }}
              >
                {apiAlert.message}
              </Alert>
            )}

            {/* ===================================================================
                WARD GROUPS LIST (2-COLUMN PROPERLY ARRANGED LAYOUT)
                =================================================================== */}
            {wardRosters.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 4, md: 6 },
                  textAlign: 'center',
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1.5px dashed #D4CDE2',
                  mb: 4.5,
                }}
              >
                <LocalHospitalIcon sx={{ fontSize: 56, color: '#C0298F', mb: 2, opacity: 0.7 }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1F2A44', mb: 1 }}>
                  No Ward Rosters Assigned Yet
                </Typography>
                <Typography variant="body2" sx={{ color: '#5C5A66', mb: 3, maxWidth: 500, mx: 'auto' }}>
                  Wards and doctor duties are dynamically synchronized with the server API. Click the button below to add a ward section.
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleAddNewWard}
                  sx={{
                    borderRadius: '50px',
                    background: 'linear-gradient(135deg, #C0298F 0%, #ED018F 100%)',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    textTransform: 'none',
                    px: 4,
                    py: 1.2,
                  }}
                >
                  + Add Ward Section
                </Button>
              </Paper>
            ) : (
              <Stack spacing={3.5} sx={{ mb: 4.5 }}>
                {wardRosters.map((ward) => (
                <Paper
                  key={ward.id}
                  elevation={0}
                  sx={{
                    borderRadius: '24px',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #EBE7F1',
                    boxShadow: '0 8px 30px rgba(61, 24, 86, 0.05)',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: 'rgba(237, 1, 143, 0.4)',
                      boxShadow: '0 12px 36px rgba(237, 1, 143, 0.1)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', lg: '330px 1fr' },
                      alignItems: 'stretch',
                    }}
                  >
                    {/* =========================================================
                        COLUMN 1 (LEFT): WARD DETAILS & STEPPER
                        ========================================================= */}
                    <Box
                      sx={{
                        backgroundColor: '#FAF9FC',
                        p: { xs: 2.5, md: 3 },
                        borderRight: { xs: 'none', lg: '1.5px solid #EBE7F1' },
                        borderBottom: { xs: '1.5px solid #EBE7F1', lg: 'none' },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box>
                        {/* Ward Badge & Delete */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                          <Chip
                            icon={<LocalHospitalIcon sx={{ fontSize: 16 }} />}
                            label="Ward Group"
                            size="small"
                            sx={{
                              backgroundColor: 'rgba(61, 24, 86, 0.08)',
                              color: '#3D1856',
                              fontWeight: 800,
                              fontSize: '0.72rem',
                            }}
                          />
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDeleteWard(ward.id)}
                            title="Delete this entire ward"
                            sx={{
                              color: '#C0298F',
                              backgroundColor: 'rgba(237, 1, 143, 0.08)',
                              '&:hover': { backgroundColor: '#ED018F', color: '#FFFFFF' },
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>

                        {/* 1. Ward Dropdown (Fetched from GET /api/Login/ward/all - Authorized) */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.8 }}>
                          <Typography variant="caption" sx={{ fontWeight: 800, color: '#1F2A44' }}>
                            WARD NAME (SELECT / MERGE)
                          </Typography>
                          {isLoadingWards && (
                            <CircularProgress size={12} sx={{ color: '#ED018F' }} />
                          )}
                        </Box>
                        <FormControl fullWidth size="small" sx={{ mb: 3 }}>
                          <Select
                            value={ward.wardName}
                            onChange={(e) => handleWardChange(ward.id, e.target.value)}
                            onOpen={() => {
                              if (apiWards.length === 0) fetchAllWards();
                            }}
                            sx={{
                              borderRadius: '12px',
                              backgroundColor: '#FFFFFF',
                              fontSize: '0.88rem',
                              fontWeight: 700,
                              color: '#1F2A44',
                              '& fieldset': { borderColor: '#E5E1EE' },
                              '&:hover fieldset': { borderColor: '#3D1856' },
                              '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                            }}
                          >
                            {Array.from(new Set([ward.wardName, ...wardOptionsList])).filter(Boolean).map((opt) => (
                              <MenuItem key={opt} value={opt} sx={{ fontSize: '0.85rem' }}>
                                {opt}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        {/* "How Many Employees?" Stepper */}
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#1F2A44', display: 'block', mb: 0.8 }}>
                          HOW MANY EMPLOYEES?
                        </Typography>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            backgroundColor: '#FFFFFF',
                            p: 0.8,
                            borderRadius: '12px',
                            border: '1.5px solid #E5E1EE',
                            mb: 2,
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() => handleEmployeeCountChange(ward.id, ward.employees.length - 1)}
                            disabled={ward.employees.length <= 1}
                            sx={{
                              backgroundColor: '#FAF9FC',
                              borderRadius: '8px',
                              border: '1px solid #E5E1EE',
                              '&:hover': { backgroundColor: '#ED018F', color: '#FFFFFF' },
                            }}
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>

                          <Typography
                            sx={{
                              flex: 1,
                              textAlign: 'center',
                              fontWeight: 800,
                              fontSize: '1.15rem',
                              color: '#3D1856',
                            }}
                          >
                            {ward.employees.length}
                          </Typography>

                          <IconButton
                            size="small"
                            onClick={() => handleEmployeeCountChange(ward.id, ward.employees.length + 1)}
                            sx={{
                              backgroundColor: '#FAF9FC',
                              borderRadius: '8px',
                              border: '1px solid #E5E1EE',
                              '&:hover': { backgroundColor: '#ED018F', color: '#FFFFFF' },
                            }}
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>

                      {/* Add Staff Button */}
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<AddIcon />}
                        onClick={() => handleAddEmployeeDirect(ward.id)}
                        sx={{
                          borderRadius: '50px',
                          borderColor: 'rgba(61, 24, 86, 0.25)',
                          color: '#3D1856',
                          fontWeight: 700,
                          fontSize: '0.78rem',
                          textTransform: 'none',
                          py: 0.8,
                          '&:hover': {
                            borderColor: '#ED018F',
                            color: '#ED018F',
                            backgroundColor: 'rgba(237, 1, 143, 0.05)',
                          },
                        }}
                      >
                        + Add Staff Member
                      </Button>
                    </Box>

                    {/* =========================================================
                        COLUMN 2 (RIGHT): MODULAR EMPLOYEE BLOCKS (BIGGER NAMES)
                        ========================================================= */}
                    <Box sx={{ p: { xs: 2.5, md: 3 } }}>
                      {/* Section Title */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#5C5A66', letterSpacing: '0.06em' }}>
                          ASSIGNED DOCTORS & STAFF ({ward.employees.length} TOTAL)
                        </Typography>
                        <Chip
                          label={ward.wardName}
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(237, 1, 143, 0.08)',
                            color: '#ED018F',
                            fontWeight: 700,
                            fontSize: '0.72rem',
                          }}
                        />
                      </Box>

                      {/* Grid of Attractive Employee Blocks */}
                      <Box
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: {
                            xs: '1fr',
                            sm: ward.employees.length === 1
                              ? 'minmax(280px, 340px)'
                              : 'repeat(auto-fill, minmax(290px, 1fr))',
                          },
                          gap: 2.2,
                          justifyContent: 'start',
                        }}
                      >
                        {ward.employees.map((emp, empIdx) => (
                          <Paper
                            key={emp.id}
                            elevation={0}
                            sx={{
                              p: 2.2,
                              borderRadius: '16px',
                              backgroundColor: '#FFFFFF',
                              border: '1.5px solid #ECE7F3',
                              boxShadow: '0 4px 14px rgba(61, 24, 86, 0.03)',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              transition: 'all 0.22s ease',
                              '&:hover': {
                                borderColor: '#ED018F',
                                boxShadow: '0 8px 22px rgba(237, 1, 143, 0.12)',
                                transform: 'translateY(-2px)',
                              },
                            }}
                          >
                            <Box>
                              {/* Block Header: Tag & Delete */}
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                                  <PersonIcon sx={{ color: '#ED018F', fontSize: 18 }} />
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      fontWeight: 800,
                                      color: '#ED018F',
                                      fontSize: '0.72rem',
                                      letterSpacing: '0.04em',
                                      textTransform: 'uppercase',
                                    }}
                                  >
                                    EMPLOYEE #{empIdx + 1}
                                  </Typography>
                                  <Chip
                                    label={`ID #${emp.rosterId || emp.employeeId || empIdx + 1}`}
                                    size="small"
                                    sx={{
                                      height: 19,
                                      fontSize: '0.66rem',
                                      fontWeight: 800,
                                      backgroundColor: '#F3F0F7',
                                      color: '#3D1856',
                                      border: '1px solid #E5E1EE',
                                    }}
                                  />
                                </Box>

                                {ward.employees.length > 1 && (
                                  <IconButton
                                    size="small"
                                    onClick={() => handleDeleteEmployee(ward.id, emp.id)}
                                    title="Remove this staff block"
                                    sx={{
                                      color: '#8E8C99',
                                      p: 0.5,
                                      '&:hover': { color: '#ED018F', backgroundColor: 'rgba(237, 1, 143, 0.08)' },
                                    }}
                                  >
                                    <DeleteIcon sx={{ fontSize: 18 }} />
                                  </IconButton>
                                )}
                              </Box>

                              {/* 3. BIGGER & BOLDER EMPLOYEE NAME DROPDOWN (Fetched from GET /api/Login/duty-roster/doctors-dropdown) */}
                              <FormControl fullWidth size="small" sx={{ mb: 1.8 }}>
                                <Select
                                  value={emp.employeeName}
                                  onChange={(e) =>
                                    handleEmployeeFieldChange(ward.id, emp.id, 'employeeName', e.target.value)
                                  }
                                  onOpen={() => {
                                    if (apiDoctors.length === 0) fetchDoctorsDropdown();
                                  }}
                                  sx={{
                                    borderRadius: '12px',
                                    backgroundColor: '#FAF9FC',
                                    fontSize: '1.02rem', // <-- BIGGER EMPLOYEE NAME
                                    fontWeight: 800,      // <-- EXTRA BOLD
                                    color: '#1F2A44',
                                    '& .MuiSelect-select': {
                                      py: 1.2,
                                    },
                                    '& fieldset': { borderColor: '#E5E1EE' },
                                    '&:hover fieldset': { borderColor: '#3D1856' },
                                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                                  }}
                                >
                                  {Array.from(new Set([emp.employeeName, ...doctorOptionsList])).filter(Boolean).map((name) => (
                                    <MenuItem key={name} value={name} sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                                      {name}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </Box>

                            {/* Secondary Description Box (Duty Area & Duty Location) */}
                            <Stack spacing={1.2}>
                              {/* Duty Area Selection */}
                              <FormControl fullWidth size="small">
                                <Select
                                  value={emp.dutyArea || 'day Duty'}
                                  onChange={(e) =>
                                    handleEmployeeFieldChange(ward.id, emp.id, 'dutyArea', e.target.value)
                                  }
                                  startAdornment={
                                    <AccessTimeIcon sx={{ color: '#8E8C99', fontSize: 16, mr: 0.8 }} />
                                  }
                                  sx={{
                                    borderRadius: '8px',
                                    backgroundColor: '#FAF9FC',
                                    fontSize: '0.82rem',
                                    fontWeight: 600,
                                    '& fieldset': { borderColor: '#EBE7F1' },
                                    '&:hover fieldset': { borderColor: '#3D1856' },
                                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                                  }}
                                >
                                  {DUTY_AREA_OPTIONS.map((area) => (
                                    <MenuItem key={area} value={area} sx={{ fontSize: '0.82rem' }}>
                                      {area}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>

                              {/* Duty Date Selection Field */}
                              <TextField
                                fullWidth
                                size="small"
                                type="date"
                                label="Duty Date"
                                InputLabelProps={{ shrink: true }}
                                value={emp.dutyDate || new Date().toISOString().split('T')[0]}
                                onChange={(e) =>
                                  handleEmployeeFieldChange(ward.id, emp.id, 'dutyDate', e.target.value)
                                }
                                InputProps={{
                                  startAdornment: (
                                    <CalendarTodayIcon sx={{ color: '#8E8C99', fontSize: 16, mr: 0.8 }} />
                                  ),
                                }}
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    borderRadius: '8px',
                                    backgroundColor: '#FAF9FC',
                                    fontSize: '0.82rem',
                                    fontWeight: 600,
                                    color: '#1F2A44',
                                    '& fieldset': { borderColor: '#EBE7F1' },
                                    '&:hover fieldset': { borderColor: '#3D1856' },
                                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                                  },
                                  '& .MuiInputLabel-root': {
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    color: '#3D1856',
                                  },
                                }}
                              />

                              {/* Duty Location / Room No */}
                              <TextField
                                fullWidth
                                size="small"
                                placeholder="Duty Location (e.g. OP Room 1)"
                                value={emp.dutyLocation ?? emp.roomNo ?? ''}
                                onChange={(e) => {
                                  handleEmployeeFieldChange(ward.id, emp.id, 'dutyLocation', e.target.value);
                                  handleEmployeeFieldChange(ward.id, emp.id, 'roomNo', e.target.value);
                                }}
                                InputProps={{
                                  startAdornment: (
                                    <MeetingRoomIcon sx={{ color: '#8E8C99', fontSize: 16, mr: 0.6 }} />
                                  ),
                                }}
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    borderRadius: '8px',
                                    backgroundColor: '#FAF9FC',
                                    fontSize: '0.8rem',
                                    '& fieldset': { borderColor: '#EBE7F1' },
                                    '&:hover fieldset': { borderColor: '#3D1856' },
                                    '&.Mui-focused fieldset': { borderColor: '#3D1856' },
                                  },
                                }}
                              />
                            </Stack>

                            {/* Action Buttons: Assign (POST) & Update (PUT) */}
                            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mt: 1.8 }}>
                              {/* Assign Button (POST) */}
                              <Button
                                fullWidth
                                variant="contained"
                                size="small"
                                disabled={assigningId === emp.id || updatingId === emp.id || assigningId === 'all'}
                                startIcon={
                                  assigningId === emp.id ? (
                                    <CircularProgress size={14} sx={{ color: '#FFFFFF' }} />
                                  ) : (
                                    <AssignmentTurnedInIcon sx={{ fontSize: 15 }} />
                                  )
                                }
                                onClick={() => handleAssignDuty(ward, emp)}
                                sx={{
                                  py: 0.9,
                                  borderRadius: '50px',
                                  backgroundColor: '#ED018F',
                                  backgroundImage: 'linear-gradient(135deg, #ED018F 0%, #3D1856 100%)',
                                  color: '#FFFFFF',
                                  fontWeight: 700,
                                  fontSize: '0.75rem',
                                  textTransform: 'none',
                                  boxShadow: '0 4px 10px rgba(237, 1, 143, 0.22)',
                                  '&:hover': {
                                    backgroundImage: 'linear-gradient(135deg, #C0298F 0%, #2A0F3D 100%)',
                                  },
                                }}
                              >
                                {assigningId === emp.id ? 'Assigning...' : 'Assign'}
                              </Button>

                              {/* Update Button (PUT) */}
                              <Button
                                fullWidth
                                variant="outlined"
                                size="small"
                                disabled={assigningId === emp.id || updatingId === emp.id || assigningId === 'all'}
                                startIcon={
                                  updatingId === emp.id ? (
                                    <CircularProgress size={14} sx={{ color: '#3D1856' }} />
                                  ) : (
                                    <EditIcon sx={{ fontSize: 15 }} />
                                  )
                                }
                                onClick={() => handleUpdateDuty(ward, emp)}
                                sx={{
                                  py: 0.9,
                                  borderRadius: '50px',
                                  borderColor: '#3D1856',
                                  color: '#3D1856',
                                  fontWeight: 700,
                                  fontSize: '0.75rem',
                                  textTransform: 'none',
                                  '&:hover': {
                                    borderColor: '#ED018F',
                                    color: '#ED018F',
                                    backgroundColor: 'rgba(237, 1, 143, 0.05)',
                                  },
                                }}
                              >
                                {updatingId === emp.id ? 'Updating...' : 'Update'}
                              </Button>
                            </Box>
                          </Paper>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </Paper>
              ))}
            </Stack>
          )}

            {/* ===================================================================
                DOWN SIDE: ADD NEW WARD & SAVE SCHEDULE
                =================================================================== */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'center',
                alignItems: 'center',
                gap: 2,
                p: 3.5,
                backgroundColor: '#FFFFFF',
                borderRadius: '22px',
                border: '2px dashed #D1CBD8',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
              }}
            >
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddNewWard}
                sx={{
                  py: 1.4,
                  px: 4,
                  borderRadius: '50px',
                  backgroundColor: '#ED018F',
                  backgroundImage: 'linear-gradient(135deg, #ED018F 0%, #3D1856 100%)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  textTransform: 'none',
                  letterSpacing: '0.03em',
                  boxShadow: '0 8px 24px rgba(237, 1, 143, 0.3)',
                  '&:hover': {
                    backgroundImage: 'linear-gradient(135deg, #C0298F 0%, #2A0F3D 100%)',
                    boxShadow: '0 10px 28px rgba(237, 1, 143, 0.4)',
                  },
                }}
              >
                + Add Another Ward Section
              </Button>

              <Button
                variant="contained"
                disabled={assigningId === 'all'}
                startIcon={
                  assigningId === 'all' ? (
                    <CircularProgress size={18} sx={{ color: '#FFFFFF' }} />
                  ) : (
                    <AssignmentTurnedInIcon />
                  )
                }
                onClick={handleSaveAndAssignAll}
                sx={{
                  py: 1.4,
                  px: 4,
                  borderRadius: '50px',
                  backgroundColor: '#3D1856',
                  backgroundImage: 'linear-gradient(135deg, #3D1856 0%, #5E2880 100%)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  textTransform: 'none',
                  letterSpacing: '0.03em',
                  boxShadow: '0 8px 24px rgba(61, 24, 86, 0.25)',
                  '&:hover': {
                    backgroundImage: 'linear-gradient(135deg, #2A0F3D 0%, #3D1856 100%)',
                    boxShadow: '0 10px 28px rgba(61, 24, 86, 0.35)',
                  },
                }}
              >
                {assigningId === 'all' ? 'Assigning All to API...' : 'Assign All Duties to API'}
              </Button>

              <Button
                variant="outlined"
                startIcon={<SaveIcon />}
                onClick={() => saveAll(wardRosters, 'Duty roster schedule saved successfully!')}
                sx={{
                  py: 1.4,
                  px: 4,
                  borderRadius: '50px',
                  borderColor: '#3D1856',
                  color: '#3D1856',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: 'rgba(61, 24, 86, 0.05)',
                    borderColor: '#3D1856',
                  },
                }}
              >
                Save Schedule
              </Button>
            </Box>
          </Container>
        </Box>
      ) : (
        /* =====================================================================
            VIEW B: NOT LOGGED IN USER (ORIGINAL PUBLIC 3-COLUMN ROSTER VIEW)
            ===================================================================== */
        <Box sx={{ pt: { xs: 7, md: 8 }, flex: 1 }}>
          {/* Public Hero Banner */}
          <Box
            sx={{
              position: 'relative',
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
                backgroundImage: `url(${HERO_BG})`,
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
                DOCTORS DUTY ROSTER
              </Typography>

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
                  letterSpacing: '0.02em',
                }}
              >
                <Link to="/" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                  Home
                </Link>
                <Box component="span" sx={{ opacity: 0.85 }}>›</Box>
                <Box component="span" sx={{ color: '#FFFFFF', fontWeight: 800 }}>
                  Duty Rosters
                </Box>
              </Typography>

              {todayDutyDate && (
                <Box sx={{ mt: 1.2, display: 'inline-block' }}>
                  <Chip
                    icon={<CalendarTodayIcon sx={{ fontSize: '14px !important', color: '#ED018F !important' }} />}
                    label={`Duty Schedule: ${todayDutyDate}`}
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      color: '#1F2A44',
                      fontWeight: 700,
                      fontSize: '0.76rem',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                      border: '1px solid rgba(237, 1, 143, 0.2)',
                    }}
                  />
                </Box>
              )}
            </Container>
          </Box>

          {/* Public Duty Rosters (Live from GET /api/Login/duty-roster/all) */}
          <Container maxWidth={false} disableGutters sx={{ py: { xs: 3.5, md: 5.5 }, px: { xs: 2.5, sm: 4, md: 6, lg: 7 }, width: '100%' }}>
            {isLoadingPublicRosters && (!displayedPublicSections || displayedPublicSections.length === 0) ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
                <CircularProgress sx={{ color: '#ED018F' }} />
              </Box>
            ) : !displayedPublicSections || displayedPublicSections.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1F2A44', mb: 1 }}>
                  No Duty Rosters Available
                </Typography>
                <Typography variant="body2" sx={{ color: '#5C5A66' }}>
                  Duty roster schedules will appear here once assigned in the database.
                </Typography>
              </Box>
            ) : (
              <Stack spacing={4}>
                {displayedPublicSections.map((section) => {
                  const doctors = section.doctors || [];
                  const docCount = doctors.length;

                  return (
                    <Box key={section.id}>
                      <Box
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: { xs: '1fr', md: '230px 1fr', lg: '250px 1fr' },
                          gap: { xs: 2, md: 2.5 },
                          alignItems: 'stretch',
                        }}
                      >
                        {/* Department Header */}
                        <Box
                          sx={{
                            p: { xs: 2.5, md: 3 },
                            borderRadius: '16px',
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #EBE7F1',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            textAlign: 'center',
                            boxShadow: '0 4px 16px rgba(61, 24, 86, 0.04)',
                          }}
                        >
                          {section.customIcon ? (
                            <Box
                              component="img"
                              src={section.customIcon}
                              alt={section.fullName}
                              sx={{ width: { xs: 44, sm: 52 }, height: { xs: 44, sm: 52 }, objectFit: 'contain', mb: 1.5 }}
                            />
                          ) : (
                            <Box sx={{ color: section.themeColor, mb: 1 }}>
                              {section.icon || <LocalHospitalIcon sx={{ fontSize: { xs: 42, sm: 48 }, color: section.themeColor }} />}
                            </Box>
                          )}
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 700,
                              color: '#1F2A44',
                              fontFamily: '"Playfair Display", Georgia, serif',
                              fontSize: { xs: '1.05rem', sm: '1.15rem' },
                              lineHeight: 1.25,
                              mb: 0.5,
                            }}
                          >
                            {section.fullName}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#5C5A66', fontWeight: 600 }}>
                            {docCount} {docCount === 1 ? 'Doctor' : 'Doctors'} on Call
                          </Typography>
                        </Box>

                        {/* Doctors Cards Grid - Straight line layout */}
                        <Box
                          sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                              xs: '1fr',
                              sm: docCount === 1
                                ? 'minmax(250px, 340px)'
                                : docCount <= 4
                                ? `repeat(${Math.max(docCount, 1)}, minmax(0, 1fr))`
                                : 'repeat(auto-fit, minmax(200px, 1fr))',
                            },
                            gap: { xs: 2, md: 2.5 },
                            alignItems: 'stretch',
                            justifyContent: 'start',
                          }}
                        >
                          {doctors.map((doctor) => (
                            <Card
                              key={doctor.id}
                              elevation={0}
                              sx={{
                                p: { xs: 2.2, sm: 2.5 },
                                borderRadius: '16px',
                                border: '1px solid #EBE7F1',
                                backgroundColor: '#FFFFFF',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                maxWidth: docCount === 1 ? { sm: 340, md: 360 } : 'none',
                                width: '100%',
                                boxShadow: '0 4px 14px rgba(61, 24, 86, 0.03)',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                  borderColor: '#ED018F',
                                  boxShadow: '0 8px 24px rgba(237, 1, 143, 0.1)',
                                  transform: 'translateY(-2px)',
                                },
                              }}
                            >
                              <Box sx={{ mb: 1.5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mb: 0.8 }}>
                                  <PersonIcon sx={{ fontSize: 13, color: '#3D1856' }} />
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      fontSize: '0.68rem',
                                      fontWeight: 800,
                                      color: '#3D1856',
                                      letterSpacing: '0.06em',
                                      textTransform: 'uppercase',
                                    }}
                                  >
                                    DUTY PHYSICIAN
                                  </Typography>
                                </Box>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontWeight: 700,
                                    color: '#1F2A44',
                                    fontSize: { xs: '0.98rem', sm: '1.05rem' },
                                    lineHeight: 1.3,
                                    mb: 0.6,
                                  }}
                                  title={doctor.name}
                                >
                                  {doctor.name}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                                  <LocationOnIcon sx={{ fontSize: 14, color: '#8E8C99' }} />
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: '#5C5A66',
                                      fontSize: { xs: '0.82rem', sm: '0.875rem' },
                                      lineHeight: 1.3,
                                    }}
                                    title={doctor.room}
                                  >
                                    {doctor.room}
                                  </Typography>
                                </Box>
                              </Box>
                              <Button
                                variant="contained"
                                component="a"
                                href={`tel:${doctor.phone}`}
                                startIcon={<CallIcon sx={{ fontSize: 18 }} />}
                                fullWidth
                                sx={{
                                  background: section.buttonGradient,
                                  color: '#FFFFFF',
                                  borderRadius: '50px',
                                  textTransform: 'none',
                                  fontWeight: 700,
                                  fontSize: { xs: '0.78rem', sm: '0.84rem' },
                                  py: 0.85,
                                  whiteSpace: 'nowrap',
                                  '&:hover': { filter: 'brightness(1.1)' },
                                }}
                              >
                                Call: {doctor.phone}
                              </Button>
                            </Card>
                          ))}
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </Stack>
            )}
          </Container>
        </Box>
      )}

      {/* =====================================================================
          ADD WARD POPUP MODAL (API CALL + PAYLOAD)
          ===================================================================== */}
      <Dialog
        open={openAddWardDialog}
        onClose={() => !isCreatingWard && setOpenAddWardDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(61, 24, 86, 0.25)',
          },
        }}
      >
        {/* Dialog Header */}
        <DialogTitle
          sx={{
            background: 'linear-gradient(135deg, #3D1856 0%, #ED018F 100%)',
            color: '#FFFFFF',
            p: 2.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LocalHospitalIcon sx={{ color: '#FFFFFF', fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.15rem', lineHeight: 1.2 }}>
                Add New Ward Section
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.75rem' }}>
                Calls API: POST /api/Login/ward/add
              </Typography>
            </Box>
          </Box>
          <IconButton
            onClick={() => setOpenAddWardDialog(false)}
            disabled={isCreatingWard}
            sx={{
              color: '#FFFFFF',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        {/* Dialog Content */}
        <DialogContent sx={{ p: { xs: 2.5, sm: 3 }, backgroundColor: '#FCFBFE' }}>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            {dialogError && (
              <Alert
                severity="error"
                sx={{ borderRadius: '12px', fontSize: '0.82rem' }}
                action={
                  <Button
                    color="inherit"
                    size="small"
                    onClick={handleAddWardLocallyFallback}
                    sx={{ textTransform: 'none', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    Add Locally
                  </Button>
                }
              >
                {dialogError}
              </Alert>
            )}

            {/* Field 1: Ward Name Text Field */}
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#1F2A44', display: 'block', mb: 0.8 }}>
                WARD SECTION NAME
              </Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Ward Name (e.g. Special Ward / New OT Block)"
                value={newWardForm.wardName}
                onChange={(e) => setNewWardForm({ ...newWardForm, wardName: e.target.value })}
                InputProps={{
                  startAdornment: <LocalHospitalIcon sx={{ color: '#ED018F', fontSize: 18, mr: 1 }} />,
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    backgroundColor: '#FFFFFF',
                    fontWeight: 600,
                  },
                }}
              />
            </Box>

            {/* Field 2: Ward Location */}
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#1F2A44', display: 'block', mb: 0.8 }}>
                WARD LOCATION
              </Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="e.g. Ground Floor, Main OPD Wing / First Floor"
                value={newWardForm.wardLocation}
                onChange={(e) => setNewWardForm({ ...newWardForm, wardLocation: e.target.value })}
                InputProps={{
                  startAdornment: <LocationOnIcon sx={{ color: '#ED018F', fontSize: 18, mr: 1 }} />,
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    backgroundColor: '#FFFFFF',
                    fontWeight: 600,
                  },
                }}
              />
            </Box>
          </Stack>
        </DialogContent>

        <Divider />

        {/* Dialog Actions */}
        <DialogActions sx={{ p: 2.2, px: 3, backgroundColor: '#FFFFFF', justifyContent: 'space-between' }}>
          <Button
            variant="text"
            onClick={() => setOpenAddWardDialog(false)}
            disabled={isCreatingWard}
            sx={{
              color: '#5C5A66',
              fontWeight: 700,
              textTransform: 'none',
              borderRadius: '50px',
              px: 2.5,
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            disabled={isCreatingWard}
            onClick={handleCreateWardSubmit}
            startIcon={
              isCreatingWard ? (
                <CircularProgress size={16} sx={{ color: '#FFFFFF' }} />
              ) : (
                <AssignmentTurnedInIcon fontSize="small" />
              )
            }
            sx={{
              py: 1.2,
              px: 3.5,
              borderRadius: '50px',
              backgroundColor: '#ED018F',
              backgroundImage: 'linear-gradient(135deg, #ED018F 0%, #3D1856 100%)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.88rem',
              textTransform: 'none',
              boxShadow: '0 8px 20px rgba(237, 1, 143, 0.3)',
              '&:hover': {
                backgroundImage: 'linear-gradient(135deg, #C0298F 0%, #2A0F3D 100%)',
              },
            }}
          >
            {isCreatingWard ? 'Adding Ward...' : 'Create Ward Section'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Website Footer */}
      <Footer />
    </Box>
  );
};

export default DutyRostersPage;