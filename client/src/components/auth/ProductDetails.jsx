import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Card, CardMedia, CardContent } from "@mui/material";
import itemData from "../../data/itemData";

const ProductDetails = () => {
    const { title } = useParams();
    const navigate = useNavigate();
    const product = itemData.find((item) => item.title === title);

    if (!product) {
        return (
            <Box sx={{ p: 4, textAlign: "center" }}>
                <Typography variant="h5">Product not found</Typography>
                <Button variant="contained" onClick={() => navigate(-1)} sx={{ mt: 2 }}>Go Back</Button>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <Card sx={{ maxWidth: 400 }}>
                <CardMedia component="img" height="250" image={product.img} alt={product.title} />
                <CardContent>
                    <Typography variant="h5" gutterBottom>{product.title}</Typography>
                    <Typography variant="body1" color="text.secondary">{product.author}</Typography>
                </CardContent>
                <Button variant="contained" sx={{ m: 2 }} onClick={() => alert("Add to cart coming soon!")}>Add to Cart</Button>
            </Card>
        </Box>
    );
};

export default ProductDetails;
