const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
// Environment variables configuration
dotenv.config();
connectDB();
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); 
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
// Test Route
app.get('/', (req, res) => {
  res.send('E-commerce Backend Server is running successfully!');
});

// Port settings
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});