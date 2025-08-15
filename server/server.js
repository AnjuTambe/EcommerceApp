
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { usersCollection, client } = require('./database');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
// Get user info
app.get('/api/user', async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    const user = await usersCollection.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user info" });
  }
});

// Update user info
app.put('/api/user', async (req, res) => {
  try {
    const { email, name, address, phone } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    const update = {};
    if (name) update.name = name;
    if (address) update.address = address;
    if (phone) update.phone = phone;
    const result = await usersCollection.updateOne({ email }, { $set: update });
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User info updated" });
  } catch (error) {
    console.error("User profile update error:", error);
    res.status(500).json({ message: "Failed to update user info", error: error.message });
  }
});

// Get orders for a user
app.get('/api/orders', async (req, res) => {
  try {
    const email = req.query.email;
    console.log('Order history requested for email:', email);
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    const database = client.db('e-commerce');
    const ordersCollection = database.collection('orders');
    const orders = await ordersCollection.find({ email }).toArray();
    console.log('Orders found:', orders);
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to the backend server!');
});

// Register route
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, confirm_password, tc } = req.body;
    if (password !== confirm_password) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check for duplicate email
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { name, email, password: hashedPassword, tc };
    await usersCollection.insertOne(newUser);
    res.status(201).json({ message: 'Successfully registered!' });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed' });
  }
});

// Order route
app.post('/api/order', async (req, res) => {
  try {
    const { name, address, phone, items, email } = req.body;
    console.log('Order received:', { name, address, phone, items, email });
    if (!name || !address || !phone || !items || !Array.isArray(items) || items.length === 0 || !email) {
      return res.status(400).json({ message: "All fields are required and cart must not be empty." });
    }
    // Save order to 'orders' collection with user's email
    const database = client.db('e-commerce');
    const ordersCollection = database.collection('orders');
    await ordersCollection.insertOne({ name, address, phone, items, email, createdAt: new Date() });
    console.log('Order saved for email:', email);
    res.status(201).json({ message: "Order placed successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Order failed" });
  }
});

// Login route
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await usersCollection.findOne({ email });

    console.log("User: ", user);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ userId: user._id }, 'your-jwt-secret', { expiresIn: '1h' });
      return res.status(200).json({ message: 'Successfully logged in!', token, name: user.name });
    } else {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Login failed' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
