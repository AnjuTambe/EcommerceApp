import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, TextField, Button, Alert } from "@mui/material";

const UserProfile = ({ userEmail }) => {
    const [user, setUser] = useState({ name: "", email: userEmail, address: "", phone: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (!userEmail) return;
        axios.get(`http://localhost:8080/api/user?email=${userEmail}`)
            .then(res => setUser(res.data.user))
            .catch(() => setError("Failed to fetch user info."));
    }, [userEmail]);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put("http://localhost:8080/api/user", user);
            setSuccess("Profile updated successfully!");
            setError("");
        } catch {
            setError("Failed to update profile.");
            setSuccess("");
        }
    };

    return (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 5, p: 3, boxShadow: 3, borderRadius: 2, background: '#fff' }}>
            <Typography variant="h4" gutterBottom>User Info</Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="body1"><strong>Name:</strong> {user.name}</Typography>
                <Typography variant="body1"><strong>Email:</strong> {user.email}</Typography>
                <Typography variant="body1"><strong>Address:</strong> {user.address || '-'}</Typography>
                <Typography variant="body1"><strong>Phone:</strong> {user.phone || '-'}</Typography>
            </Box>
        </Box>
    );
};

export default UserProfile;
