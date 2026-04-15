/**
 * Certificate Routes
 * API endpoints for certificate verification, QR code generation, and listing
 */
const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const { calculateTrustScore } = require('../utils/trustScorer');
const dummyCertificates = require('../data/dummyCertificates');

// In-memory fallback store (used when MongoDB is unavailable)
let inMemoryCerts = [...dummyCertificates];

/**
 * Helper: Try to use MongoDB model, fall back to in-memory data
 */
async function getCertificateById(certificateId) {
  try {
    const Certificate = require('../models/Certificate');
    const cert = await Certificate.findOne({ certificateId });
    if (cert) return cert.toObject();
  } catch {
    // MongoDB not available, use in-memory fallback
  }
  return inMemoryCerts.find((c) => c.certificateId === certificateId) || null;
}

async function getAllCertificates() {
  try {
    const Certificate = require('../models/Certificate');
    const certs = await Certificate.find({});
    if (certs.length > 0) return certs.map((c) => c.toObject());
  } catch {
    // MongoDB not available
  }
  return inMemoryCerts;
}

/**
 * POST /api/verify
 * Verify a certificate by its ID
 */
router.post('/verify', async (req, res) => {
  try {
    const { certificateId } = req.body;

    if (!certificateId || certificateId.trim() === '') {
      return res.status(400).json({
        status: 'error',
        message: 'Certificate ID is required',
      });
    }

    const cert = await getCertificateById(certificateId.trim());

    if (!cert) {
      return res.status(404).json({
        status: 'not_found',
        message: 'Certificate not found in our database',
        trustScore: 0,
        details: {
          institution: 'N/A',
          issueDate: 'N/A',
          validity: 'Unknown',
          anomalies: ['Certificate ID not found in any registered institution database'],
        },
      });
    }

    // Calculate trust score using the scoring engine
    const { trustScore, anomalies } = calculateTrustScore(cert);

    // Determine validity status based on trust score
    let validity = 'Valid';
    let status = 'valid';
    if (trustScore < 40) {
      validity = 'Likely Fake';
      status = 'fake';
    } else if (trustScore < 70) {
      validity = 'Suspicious';
      status = 'suspicious';
    } else if (cert.status === 'expired') {
      validity = 'Expired';
      status = 'expired';
    } else if (cert.status === 'revoked') {
      validity = 'Revoked';
      status = 'revoked';
    }

    return res.json({
      status,
      trustScore,
      details: {
        certificateId: cert.certificateId,
        holderName: cert.holderName,
        institution: cert.institution || 'N/A',
        course: cert.course || 'N/A',
        grade: cert.grade || 'N/A',
        issueDate: cert.issueDate || 'N/A',
        expiryDate: cert.expiryDate || 'N/A',
        registrationNumber: cert.registrationNumber || 'N/A',
        validity,
        anomalies: anomalies.length > 0 ? anomalies : ['No anomalies detected'],
      },
    });
  } catch (error) {
    console.error('Verification error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error during verification',
    });
  }
});

/**
 * POST /api/generate-qr
 * Generate a QR code for a certificate ID
 */
router.post('/generate-qr', async (req, res) => {
  try {
    const { certificateId } = req.body;

    if (!certificateId) {
      return res.status(400).json({
        status: 'error',
        message: 'Certificate ID is required',
      });
    }

    // Generate QR code as data URL
    const qrData = JSON.stringify({ certificateId, verifyUrl: `/api/verify` });
    const qrCodeDataUrl = await QRCode.toDataURL(qrData, {
      width: 300,
      margin: 2,
      color: {
        dark: '#0d9488',
        light: '#ffffff',
      },
    });

    return res.json({
      status: 'success',
      certificateId,
      qrCode: qrCodeDataUrl,
    });
  } catch (error) {
    console.error('QR generation error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to generate QR code',
    });
  }
});

/**
 * POST /api/decode-qr
 * Decode QR code data and verify the certificate
 */
router.post('/decode-qr', async (req, res) => {
  try {
    const { qrData } = req.body;

    if (!qrData) {
      return res.status(400).json({
        status: 'error',
        message: 'QR data is required',
      });
    }

    let decoded;
    try {
      decoded = JSON.parse(qrData);
    } catch {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid QR code data',
      });
    }

    if (!decoded.certificateId) {
      return res.status(400).json({
        status: 'error',
        message: 'QR code does not contain a valid certificate ID',
      });
    }

    // Verify the certificate from the decoded QR data
    const cert = await getCertificateById(decoded.certificateId);

    if (!cert) {
      return res.json({
        status: 'not_found',
        message: 'Certificate not found',
        trustScore: 0,
      });
    }

    const { trustScore, anomalies } = calculateTrustScore(cert);

    return res.json({
      status: trustScore >= 70 ? 'valid' : trustScore >= 40 ? 'suspicious' : 'fake',
      trustScore,
      details: {
        certificateId: cert.certificateId,
        holderName: cert.holderName,
        institution: cert.institution || 'N/A',
        course: cert.course || 'N/A',
        issueDate: cert.issueDate || 'N/A',
        validity: trustScore >= 70 ? 'Valid' : trustScore >= 40 ? 'Suspicious' : 'Likely Fake',
        anomalies,
      },
    });
  } catch (error) {
    console.error('QR decode error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to decode QR data',
    });
  }
});

/**
 * GET /api/certificates
 * List all certificates (for demo purposes)
 */
router.get('/certificates', async (req, res) => {
  try {
    const certs = await getAllCertificates();
    return res.json({
      status: 'success',
      count: certs.length,
      certificates: certs.map((c) => ({
        certificateId: c.certificateId,
        holderName: c.holderName,
        institution: c.institution,
        course: c.course,
        status: c.status,
      })),
    });
  } catch (error) {
    console.error('List error:', error);
    return res.status(500).json({ status: 'error', message: 'Failed to fetch certificates' });
  }
});

module.exports = router;
