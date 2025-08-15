
import React, { useState } from "react";
import { Grid, Typography, TextField, Box } from "@mui/material";
import SidebarMenu from "../SidebarMenu";
import itemData from "../../data/itemData";
import ItemCard from "./ItemCard";

export const Dashboard = ({ isLoggedIn, addTocart, userName }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");

    const handleSearch = (event) => setSearchTerm(event.target.value);

    // Filter items by search and selected category
    let filteredItems = itemData;
    if (selectedCategory) {
        filteredItems = filteredItems.filter(item => item.category === selectedCategory);
    }
    if (searchTerm) {
        filteredItems = filteredItems.filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (!isLoggedIn) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <h2 className="text-2xl font-bold text-purple-600">Please log in to access the shop.</h2>
            </div>
        );
    }

    // Only show products if a category is selected
    const categoriesToShow = selectedCategory ? [selectedCategory] : [];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#f9fafb' }}>
            {/* Sidebar on the left, fixed width */}
            <div style={{ width: '260px', background: '#fff', borderRight: '1px solid #eee', minHeight: '100vh', boxShadow: '2px 0 8px rgba(0,0,0,0.03)', flexShrink: 0 }}>
                <SidebarMenu userName={userName} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
            </div>
            {/* Main Content on the right, fills remaining space and never overlaps sidebar */}
            <main style={{ flex: 1, padding: '32px 40px', marginLeft: '260px', minWidth: 0 }}>
                <section style={{ marginBottom: 32 }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#333', marginBottom: 8 }}>Welcome, {userName}!</h1>
                    <p style={{ fontSize: '1.2rem', color: '#7c3aed', marginBottom: 16 }}>Discover the best products, handpicked for you.</p>
                </section>
                <section style={{ maxWidth: 400, marginBottom: 32 }}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={handleSearch}
                        style={{ width: '100%', padding: '12px', borderRadius: 8, border: '1px solid #ccc', fontSize: '1rem' }}
                    />
                </section>
                {/* Products Grid */}
                <section>
                    {selectedCategory === "" ? (
                        <div style={{ textAlign: 'center', fontSize: '1.2rem', color: '#888', marginTop: 40 }}>Please select a category from the sidebar to view products.</div>
                    ) : (
                        categoriesToShow.map((cat) => {
                            const items = filteredItems.filter((item) => item.category === cat);
                            if (items.length === 0) return null;
                            return (
                                <div key={cat} style={{ marginBottom: 40 }}>
                                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#7c3aed', marginBottom: 16 }}>Clothing for {cat}</h2>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
                                        {items.map((item, index) => (
                                            <div key={index} style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', padding: 20, width: 240, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <img src={item.image} alt={item.title} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 12, marginBottom: 16 }} />
                                                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#333', marginBottom: 8, textAlign: 'center' }}>{item.title}</h3>
                                                {item.price && (
                                                    <p style={{ color: '#7c3aed', fontWeight: 700, fontSize: '1rem', marginBottom: 12 }}>${item.price}</p>
                                                )}
                                                <button
                                                    style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(90deg,#7c3aed,#f472b6)', color: '#fff', borderRadius: 8, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', marginTop: 8 }}
                                                    onClick={() => addTocart(item)}
                                                >
                                                    Add to Cart
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </section>
            </main>
        </div>
    );
};
