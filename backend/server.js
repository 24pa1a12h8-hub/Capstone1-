/**
 * TrustChain+ Backend Server
 * Express server for certificate verification API
 */
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const certificateRoutes = require('./routes/certificates');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/trustchain';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', certificateRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'TrustChain+ API is running' });
});

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`TrustChain+ server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    // Start server without MongoDB (uses in-memory fallback)
    console.log('Starting server without MongoDB (in-memory mode)...');
    app.listen(PORT, () => {
      console.log(`TrustChain+ server running on port ${PORT} (in-memory mode)`);
    });
  }
};

startServer();
