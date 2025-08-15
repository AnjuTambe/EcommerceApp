import React from "react";
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";


import { useNavigate } from "react-router-dom";

const ItemCard = ({ item, addTocart }) => {
    const navigate = useNavigate();
    return (
        <Card sx={{ maxWidth: 345, borderRadius: 2, boxShadow: 3 }}>
            <CardMedia component="img" height="180" image={item.img} alt={item.title} />
            <CardContent>
                <Typography gutterBottom variant="h6" component="div">
                    {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {item.author}
                </Typography>
            </CardContent>
            <CardActions>
                <Button
                    size="small"
                    variant="contained"
                    onClick={() => addTocart(item)}
                    color="primary"
                    fullWidth
                >
                    Add to Cart
                </Button>
                <Button
                    size="small"
                    variant="outlined"
                    color="secondary"
                    onClick={() => navigate(`/product/${item.title}`)}
                    fullWidth
                >
                    View Details
                </Button>
            </CardActions>
        </Card>
    );
};

export default ItemCard;
