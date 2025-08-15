import React, { useState } from "react";
import { Box, Typography, Tabs, Tab } from "@mui/material";
import { ShoppingBag } from "@mui/icons-material";
import UserLogin from "./UserLogin.jsx";
import Registration from "./Registration.jsx";
const LoginReg = ({ onLogin }) => {
    const [tab, setTab] = useState(0);
    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#f6f8fa", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Box sx={{ width: 400, bgcolor: "white", borderRadius: 4, boxShadow: 4, p: 4, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Box sx={{ mb: 2 }}>
                    <ShoppingBag sx={{ color: "#7c3aed", fontSize: 48, mb: 1 }} />
                </Box>
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                    Sauranjali-Shop
                </Typography>
                <Tabs value={tab} onChange={(event, newValue) => setTab(newValue)} centered sx={{ mb: 2 }}>
                    <Tab label="Login" />
                    <Tab label="Registration" />
// ...existing code...
            
                </Tabs>
                {tab === 0 ? <UserLogin onLogin={typeof onLogin === 'function' ? onLogin : () => {}} /> : <Registration onLogin={typeof onLogin === 'function' ? onLogin : () => {}} />}
            </Box>
        </Box>
    );
}

export default LoginReg;
