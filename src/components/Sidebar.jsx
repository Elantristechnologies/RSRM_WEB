// =================================================================================
// HOME PAGE SIDEBAR COMPONENT (src/components/Sidebar.jsx)
// Theme: Deep Royal Purple (#3D1856) & Vibrant Pink (#ED018F / #C0298F)
// Ordered strictly as requested (Items 1 to 12)
// =================================================================================
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Box,
    Drawer,
    IconButton,
    Typography,
    List,
    ListItem,
    ListItemButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CrestLogo from './CrestLogo';

// =================================================================================
// NAVIGATION ITEMS (Ordered 1 to 12)
// 1. Home
// 2. History
// 3. Superintendent List (newly added)
// 4. Specialities
// 5. Faculty
// 6. Hospital Data
// 7. Schemes
// 8. Research & Publications
// 9. Academics
// 10. News & Events
// 11. Duty Roster
// 12. Contact
// =================================================================================
const sidebarItems = [
    { name: 'Home', path: '/', sectionId: '#home' },
    { name: 'History', path: '/history', sectionId: '' },
    { name: 'Specialities & Facilities ', path: '/services', sectionId: '#services' },
    { name: 'Faculty', path: '/', sectionId: '#faculty' },
    { name: 'Hospital Data', path: '/hospital-data', sectionId: '' },
    { name: 'Schemes', path: '/', sectionId: '#government-schemes' },
    { name: 'Research & Publications', path: '/research', sectionId: '' },
    { name: 'Academics', path: '/', sectionId: '#academics' },
    { name: 'News & Events', path: '/news-events', sectionId: '' },
    { name: 'Duty Roster', path: '/duty-roster', sectionId: '' },
    { name: 'Contact', path: '/', sectionId: '#contact' },
];

const Sidebar = ({ open, onClose }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleItemClick = (item) => {
        onClose();

        // Direct page navigation (non-home routes with no anchor)
        if (item.path !== '/' && !item.sectionId) {
            navigate(item.path);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Anchor scroll navigation
        if (item.sectionId) {
            const targetPath = item.path || '/';
            if (location.pathname !== targetPath) {
                navigate(targetPath);
                setTimeout(() => {
                    const el = document.querySelector(item.sectionId);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 200);
            } else {
                const el = document.querySelector(item.sectionId);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
            return;
        }

        // Fallback
        navigate(item.path);
    };

    const getIsActive = (item) => {
        if (item.sectionId && item.sectionId !== '') {
            return false;
        }
        if (item.path === '/' && location.pathname === '/') {
            return item.name === 'Home';
        }
        return item.path !== '/' && location.pathname === item.path;
    };

    const renderItem = (item) => {
        const isActive = getIsActive(item);
        return (
            <ListItem key={item.name} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                    onClick={() => handleItemClick(item)}
                    sx={{
                        py: 1.2,
                        px: 2.5,
                        borderRadius: '10px',
                        backgroundColor: isActive ? 'rgba(237, 1, 143, 0.08)' : 'transparent',
                        borderLeft: isActive ? '3px solid #ED018F' : '3px solid transparent',
                        transition: 'all 0.22s ease',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        '&:hover': {
                            backgroundColor: 'rgba(237, 1, 143, 0.06)',
                            borderLeft: '3px solid #ED018F',
                            transform: 'translateX(4px)',
                            '& .item-label': { color: '#ED018F' },
                            '& .item-arrow': { color: '#ED018F', transform: 'translateX(3px)' },
                        },
                    }}
                >
                    <Typography
                        className="item-label"
                        sx={{
                            fontFamily: '"Inter", sans-serif',
                            fontSize: '0.93rem',
                            fontWeight: isActive ? 700 : 500,
                            color: isActive ? '#ED018F' : '#1F2A44',
                            letterSpacing: '0.01em',
                            transition: 'color 0.2s ease',
                        }}
                    >
                        {item.name}
                    </Typography>
                    <ChevronRightIcon
                        className="item-arrow"
                        sx={{
                            fontSize: 18,
                            color: isActive ? '#ED018F' : 'rgba(92, 90, 102, 0.35)',
                            transition: 'all 0.2s ease',
                        }}
                    />
                </ListItemButton>
            </ListItem>
        );
    };

    return (
        <Drawer
            anchor="left"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: { xs: 320, sm: 400 },
                    backgroundColor: '#FFFFFF',
                    boxShadow: '10px 0 40px rgba(61, 24, 86, 0.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderRight: 'none',
                },
            }}
        >
            <Box sx={{ flex: 1, overflowY: 'auto' }}>

                {/* ── TOP HEADER ── */}
                <Box
                    sx={{
                        p: 2.5,
                        background: 'linear-gradient(135deg, #3D1856 0%, #2A0F3D 100%)',
                        color: '#FFFFFF',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <CrestLogo size={42} />
                            <Box>
                                <Typography sx={{
                                    fontWeight: 800, fontSize: '0.85rem', lineHeight: 1.2,
                                    letterSpacing: '0.04em', color: '#FFFFFF', fontFamily: '"Inter", sans-serif',
                                }}>
                                    GOVT RSRM
                                </Typography>
                                <Typography sx={{
                                    display: 'block', fontSize: '0.65rem', color: 'rgba(255,255,255,0.72)',
                                    letterSpacing: '0.04em', fontWeight: 600, fontFamily: '"Inter", sans-serif',
                                }}>
                                    LYING IN HOSPITAL
                                </Typography>
                                <Typography sx={{
                                    display: 'block', fontSize: '0.58rem', color: 'rgba(255,255,255,0.5)',
                                    letterSpacing: '0.03em', fontWeight: 500, fontFamily: '"Inter", sans-serif',
                                }}>
                                    ROYAPURAM, CHENNAI-13
                                </Typography>
                            </Box>
                        </Box>
                        <IconButton
                            onClick={onClose}
                            size="small"
                            sx={{
                                color: '#FFFFFF',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                '&:hover': { backgroundColor: '#ED018F' },
                            }}
                        >
                            <CloseIcon fontSize="small" />
                        </IconButton>
                    </Box>

                    {/* Pink accent line */}
                    <Box sx={{
                        mt: 2, height: 2.5, width: '100%', borderRadius: 2,
                        background: 'linear-gradient(90deg, #ED018F 0%, #C0298F 60%, transparent 100%)',
                    }} />
                </Box>

                {/* ── MAIN NAVIGATION HEADER ── */}
                <Box sx={{ px: 2.5, pt: 2.5, pb: 0.5 }}>
                    <Typography sx={{
                        fontSize: '0.68rem', fontWeight: 800, color: '#3D1856',
                        letterSpacing: '0.14em', fontFamily: '"Inter", sans-serif', textTransform: 'uppercase',
                    }}>
                        Main Navigation
                    </Typography>
                </Box>

                {/* ── ALL 12 ORDERED NAVIGATION ITEMS ── */}
                <List sx={{ px: 1.5, py: 0.5 }}>
                    {sidebarItems.map((item) => renderItem(item))}
                </List>

            </Box>

            {/* ── FOOTER ── */}
            <Box sx={{
                p: 2, textAlign: 'center',
                borderTop: '1px solid rgba(61, 24, 86, 0.08)',
                background: 'rgba(61, 24, 86, 0.02)',
            }}>
                <Typography sx={{
                    fontSize: '0.7rem', color: '#5C5A66',
                    fontWeight: 600, fontFamily: '"Inter", sans-serif',
                }}>
                    Royapuram, Chennai-13
                </Typography>
            </Box>
        </Drawer>
    );
};

export default Sidebar;
