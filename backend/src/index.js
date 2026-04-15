/**
 * TrustChain+ Backend Server
 * Express server with Firestore integration for certificate verification
 */

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const certificateRoutes = require("./routes/certificates");
const qrRoutes = require("./routes/qr");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    service: "TrustChain+ API",
    version: "1.0.0",
    status: "running",
  });
});

// Routes
app.use("/api/certificates", certificateRoutes);
app.use("/api/qr", qrRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`TrustChain+ server running on port ${PORT}`);
});

module.exports = app;
