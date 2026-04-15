/**
 * Certificate Model
 * Defines the schema for certificate documents in MongoDB
 */
const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  certificateId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  holderName: {
    type: String,
    required: true,
  },
  institution: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  issueDate: {
    type: String,
    required: true,
  },
  expiryDate: {
    type: String,
    default: null,
  },
  grade: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ['valid', 'fake', 'expired', 'revoked'],
    default: 'valid',
  },
  registrationNumber: {
    type: String,
    default: null,
  },
  anomalies: {
    type: [String],
    default: [],
  },
}, { timestamps: true });

module.exports = mongoose.model('Certificate', certificateSchema);
