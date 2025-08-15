import React, { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Checkout = ({ cartItems, clearCart, userEmail }) => {
    const [form, setForm] = useState({ name: "", address: "", phone: "" });
    const [error, setError] = useState({ status: false, msg: "", type: "" });
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.address || !form.phone) {
            setError({ status: true, msg: "All fields are required", type: "error" });
            return;
        }
        try {
            await axios.post("http://localhost:8080/api/order", {
                ...form,
                items: cartItems,
                email: userEmail,
            });
            // Update user address in profile after order
            await axios.put("http://localhost:8080/api/user", {
                email: userEmail,
                address: form.address,
                name: form.name,
                phone: form.phone,
            });
            setSuccess(true);
            clearCart();
            setTimeout(() => navigate("/dashboard"), 2000);
        } catch (err) {
            setError({ status: true, msg: "Order failed. Please try again.", type: "error" });
        }
    };

    return (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 5 }}>
            <Typography variant="h4" gutterBottom>Checkout</Typography>
            <form onSubmit={handleSubmit}>
                <TextField label="Name" name="name" fullWidth margin="normal" value={form.name} onChange={handleChange} />
                <TextField label="Address" name="address" fullWidth margin="normal" value={form.address} onChange={handleChange} />
                <TextField label="Phone" name="phone" fullWidth margin="normal" value={form.phone} onChange={handleChange} />
                <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>Place Order</Button>
            </form>
            {error.status && <Alert severity={error.type} sx={{ mt: 2 }}>{error.msg}</Alert>}
            {success && <Alert severity="success" sx={{ mt: 2 }}>Order placed successfully!</Alert>}
        </Box>
    );
};

export default Checkout;
