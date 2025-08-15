
import React from 'react';
import { AppBar, Toolbar, Typography, Box, InputBase, IconButton, Button, Badge, Select, MenuItem } from '@mui/material';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ListAltIcon from '@mui/icons-material/ListAlt';
import MenuIcon from '@mui/icons-material/Menu';

const categories = [
    'All', 'Fashion', 'Electronics', 'Home', 'Beauty', 'Toys', 'Groceries', 'Books', 'Sports'
];
const menuItems = [
    'Haul', 'Same-Day Delivery', 'Medical Care', 'Luxury', 'Keep Shopping For', 'Prime Video', 'Buy Again', 'Browsing History', 'Pet Supplies', 'Books', 'Household, Health & Baby Care'
];

const Navbar = ({ userName, cartCount, userAddress, onLogout }) => {
    const [category, setCategory] = React.useState('All');
    const handleCategoryChange = (event) => {
        setCategory(event.target.value);
    };
        return (
            <AppBar position="static" sx={{ bgcolor: '#232f3e', color: 'white', boxShadow: 'none' }}>
                <Toolbar sx={{ minHeight: 64, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                    {/* Branding */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: 12 }}>
                        <rect width="48" height="48" rx="12" fill="#a78bfa" />
                        <path d="M16 20V16C16 12.6863 18.6863 10 22 10C25.3137 10 28 12.6863 28 16V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <rect x="12" y="20" width="24" height="18" rx="4" fill="white" />
                        <path d="M20 26V28" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
                        <path d="M28 26V28" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', letterSpacing: 1 }}>
                            Sauranjali-Shop
                        </Typography>
                    </Box>
                    {/* Location */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: '#263043', px: 2, py: 1, borderRadius: 2 }}>
                        <span role="img" aria-label="location" style={{ fontSize: 22, marginRight: 6 }}>📍</span>
                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>Deliver to {userName || 'Guest'}</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>{userAddress || 'Mountain View, 94040'}</Typography>
                        </Box>
                    </Box>
                    {/* Main actions */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        {userName ? (
                            <Button onClick={onLogout} sx={{ color: '#232f3e', bgcolor: '#fff', textTransform: 'none', fontWeight: 700, px: 3, borderRadius: 2, boxShadow: 1, '&:hover': { bgcolor: '#f5f5f5' } }}>
                                Logout
                            </Button>
                        ) : (
                            <Button component={Link} to="/account" sx={{ color: '#fff', bgcolor: '#37475a', textTransform: 'none', fontWeight: 700, px: 3, borderRadius: 2, boxShadow: 1, '&:hover': { bgcolor: '#232f3e' } }}>
                                Login/Register
                            </Button>
                        )}
                        <Link to="/account" style={{ color: 'white', textDecoration: 'none' }}>
                            <Box sx={{ px: 2, py: 1, borderRadius: 2, transition: 'background 0.2s', '&:hover': { bgcolor: '#263043' }, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <Typography variant="body2" sx={{ fontWeight: 400 }}>Hello, {userName || 'Guest'}</Typography>
                                <Typography variant="body1" sx={{ fontWeight: 700 }}>Account</Typography>
                            </Box>
                        </Link>
                        <Link to="/orders" style={{ color: 'white', textDecoration: 'none' }}>
                            <Box sx={{ px: 2, py: 1, borderRadius: 2, transition: 'background 0.2s', '&:hover': { bgcolor: '#263043' }, display: 'flex', alignItems: 'center' }}>
                                <Typography variant="body1" sx={{ fontWeight: 700 }}>Orders</Typography>
                            </Box>
                        </Link>
                        <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>
                            <Box sx={{ px: 2, py: 1, borderRadius: 2, transition: 'background 0.2s', '&:hover': { bgcolor: '#263043' }, display: 'flex', alignItems: 'center' }}>
                                <ShoppingCartIcon style={{ fontSize: 28, marginRight: 6 }} />
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>{cartCount || 0}</Typography>
                                <Typography variant="body1" sx={{ ml: 1 }}>Cart</Typography>
                            </Box>
                        </Link>
                    </Box>
                </Toolbar>
            </AppBar>
        );
};

export default Navbar;
