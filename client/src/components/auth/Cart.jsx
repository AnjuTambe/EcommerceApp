import React from "react";
import { List, ListItem, ListItemText, Button, Typography, Box, IconButton, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Cart = ({ cartItems, removeFromCart, updateQuantity }) => {
    const navigate = useNavigate();
    const getTotal = () => {
        return cartItems.reduce((sum, item) => sum + (item.quantity * (item.price || 100)), 0);
    };

    return (
        <Box sx={{ maxWidth: 600, margin: "0 auto", mt: 4 }}>
            <Typography variant="h4" gutterBottom>Cart</Typography>
            {cartItems.length === 0 ? (
                <Typography>Your cart is empty</Typography>
            ) : (
                <List>
                    {cartItems.map((item) => (
                        <ListItem key={item.title} sx={{ display: "flex", alignItems: "center" }}>
                            <ListItemText
                                primary={item.title}
                                secondary={item.author}
                            />
                            <TextField
                                type="number"
                                size="small"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.title, Math.max(1, Number(e.target.value)))}
                                sx={{ width: 80, mr: 2 }}
                                inputProps={{ min: 1 }}
                            />
                            <Typography sx={{ mr: 2 }}>
                                ₹{(item.price || 100) * item.quantity}
                            </Typography>
                            <IconButton color="error" onClick={() => removeFromCart(item.title)}>
                                Remove
                            </IconButton>
                        </ListItem>
                    ))}
                </List>
            )}
            {cartItems.length > 0 && (
                <Box sx={{ mt: 3, textAlign: "right" }}>
                    <Typography variant="h6">Total: ₹{getTotal()}</Typography>
                    <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={() => navigate("/checkout")}>Checkout</Button>
                </Box>
            )}
        </Box>
    );
};

export default Cart;
