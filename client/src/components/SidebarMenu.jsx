import React, { useState } from "react";
import { Box, Typography, List, ListItemButton, Collapse, Divider } from "@mui/material";
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import itemData from "../data/itemData";

const categories = [
  "Women", "Men", "Girls", "Boys", "Baby", "Luggage", "Luxury Stores", "The Drop", "Sales & Deals"
];

const moreToExplore = [
  "Our Brands", "The Shop by Shopbop", "Artist Merch Shop"
];

function getProductsByCategory(category) {
  return itemData.filter(item => item.category && item.category.toLowerCase() === category.toLowerCase());
}

const SidebarMenu = ({ userName, selectedCategory, setSelectedCategory }) => {
  const [openCategory, setOpenCategory] = useState("");

  const handleClick = (cat) => {
  // Always set selectedCategory to the clicked category
  setOpenCategory(openCategory === cat ? "" : cat);
  setSelectedCategory(cat);
  };

  return (
    <Box sx={{ width: 320, bgcolor: '#fff', minHeight: '100vh', boxShadow: 3, p: 2, borderRadius: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box sx={{ bgcolor: '#232f3e', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
          <span role="img" aria-label="user" style={{ fontSize: 32, color: '#fff' }}>👤</span>
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>Hello, {userName}</Typography>
      </Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>MAIN MENU</Typography>
      <Divider sx={{ mb: 2 }} />
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Clothing, Shoes, Jewelry & Watches</Typography>
      <List>
        {categories.map(cat => (
          <React.Fragment key={cat}>
            <ListItemButton onClick={() => handleClick(cat)} selected={selectedCategory === cat}>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>{cat}</Typography>
              {openCategory === cat ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={openCategory === cat} timeout="auto" unmountOnExit>
              <Box sx={{ pl: 3, pb: 1 }}>
                {getProductsByCategory(cat).length > 0 ? (
                  getProductsByCategory(cat).map((item, idx) => (
                    <Box key={idx} sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>{item.title} - ${item.price}</Typography>
                    </Box>
                  ))
                ) : (
                  <Typography variant="body2" sx={{ color: '#888' }}>No products yet.</Typography>
                )}
              </Box>
            </Collapse>
          </React.Fragment>
        ))}
      </List>
      <Divider sx={{ my: 2 }} />
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>More to Explore</Typography>
      <List>
        {moreToExplore.map((item, idx) => (
          <ListItemButton key={item}>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>{item}</Typography>
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default SidebarMenu;
