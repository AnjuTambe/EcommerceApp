import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, List, ListItem, ListItemText, Alert } from "@mui/material";

const OrderHistory = ({ userEmail }) => {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!userEmail) return;
        axios.get(`http://localhost:8080/api/orders?email=${userEmail}`)
            .then(res => setOrders(res.data.orders))
            .catch(() => setError("Failed to fetch orders."));
    }, [userEmail]);

    return (
        <Box sx={{ maxWidth: 600, mx: "auto", mt: 5 }}>
            <Typography variant="h4" gutterBottom>Order History</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            {orders.length === 0 ? (
                <Typography>No orders found.</Typography>
            ) : (
                <List>
                    {orders.map((order, idx) => (
                        <ListItem key={order._id || idx} alignItems="flex-start">
                            <ListItemText
                                primary={`Order placed on ${new Date(order.createdAt).toLocaleString()}`}
                                secondary={order.items.map(item => `${item.title} x${item.quantity}`).join(", ")}
                            />
                        </ListItem>
                    ))}
                </List>
            )}
        </Box>
    );
};

export default OrderHistory;
