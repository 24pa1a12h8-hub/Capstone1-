/**
 * QR Code Routes
 * Generate QR codes for certificates and decode QR data to verify.
 */

const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");
const { db, useInMemory } = require("../config/firebase");
const store = require("../store/inMemoryStore");
const { analyzeCertificate } = require("../services/verificationService");

/**
 * POST /api/qr/generate
 * Generate a QR code image (base64) for a given certificate ID
 */
router.post("/generate", async (req, res) => {
  try {
    const { certificateId } = req.body;

    if (!certificateId) {
      return res.status(400).json({ error: "certificateId is required" });
    }

    // Verify the certificate exists
    let certData = null;
    if (useInMemory) {
      certData = store.getCertificate(certificateId);
    } else {
      const doc = await db
        .collection("certificates")
        .doc(certificateId)
        .get();
      if (doc.exists) {
        certData = { certificateId: doc.id, ...doc.data() };
      }
    }

    if (!certData) {
      return res.status(404).json({ error: "Certificate not found" });
    }

    // Generate QR code with certificate data encoded as JSON
    const qrPayload = JSON.stringify({
      certificateId: certData.certificateId,
      holder: certData.holderName,
      institution: certData.institution,
      verifyUrl: `/api/certificates/verify`,
    });

    const qrDataUrl = await QRCode.toDataURL(qrPayload, {
      width: 300,
      margin: 2,
      color: {
        dark: "#0d9488",
        light: "#ffffff",
      },
    });

    return res.json({
      certificateId,
      qrCode: qrDataUrl,
      payload: qrPayload,
    });
  } catch (error) {
    console.error("QR generation error:", error);
    return res.status(500).json({ error: "Failed to generate QR code" });
  }
});

/**
 * POST /api/qr/decode
 * Decode QR data (JSON string) and verify the certificate
 */
router.post("/decode", async (req, res) => {
  try {
    const { qrData } = req.body;

    if (!qrData) {
      return res.status(400).json({ error: "qrData is required" });
    }

    let parsed;
    try {
      parsed = JSON.parse(qrData);
    } catch {
      return res.status(400).json({ error: "Invalid QR data format" });
    }

    const { certificateId } = parsed;
    if (!certificateId) {
      return res
        .status(400)
        .json({ error: "QR data does not contain a certificate ID" });
    }

    // Look up and verify
    let certData = null;
    if (useInMemory) {
      certData = store.getCertificate(certificateId);
    } else {
      const doc = await db
        .collection("certificates")
        .doc(certificateId)
        .get();
      if (doc.exists) {
        certData = { certificateId: doc.id, ...doc.data() };
      }
    }

    if (!certData) {
      return res.status(404).json({
        status: "fake",
        trustScore: 0,
        details: {
          institution: "Unknown",
          issueDate: "Unknown",
          validity: "Not Found",
          anomalies: [
            {
              type: "NOT_FOUND",
              severity: "critical",
              message: "Certificate from QR code not found in any database",
            },
          ],
        },
      });
    }

    const result = analyzeCertificate(certData);
    return res.json(result);
  } catch (error) {
    console.error("QR decode error:", error);
    return res.status(500).json({ error: "Failed to decode QR data" });
  }
});

module.exports = router;
