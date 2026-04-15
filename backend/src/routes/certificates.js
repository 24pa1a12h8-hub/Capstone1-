/**
 * Certificate Routes
 * Handles certificate verification, listing, and lookup endpoints.
 */

const express = require("express");
const router = express.Router();
const { db, useInMemory } = require("../config/firebase");
const store = require("../store/inMemoryStore");
const { analyzeCertificate } = require("../services/verificationService");

/**
 * POST /api/certificates/verify
 * Verify a certificate by its ID and return trust score
 */
router.post("/verify", async (req, res) => {
  try {
    const { certificateId } = req.body;

    if (!certificateId) {
      return res.status(400).json({
        error: "certificateId is required",
        status: "error",
      });
    }

    let certData = null;

    if (useInMemory) {
      // Use in-memory store
      certData = store.getCertificate(certificateId);
    } else {
      // Use Firestore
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
              message: `Certificate "${certificateId}" does not exist in any verified database`,
            },
          ],
        },
      });
    }

    // Run verification analysis
    const result = analyzeCertificate(certData);
    return res.json(result);
  } catch (error) {
    console.error("Verification error:", error);
    return res.status(500).json({
      error: "Internal server error during verification",
      status: "error",
    });
  }
});

/**
 * GET /api/certificates
 * List all certificates (for demo/admin purposes)
 */
router.get("/", async (req, res) => {
  try {
    let certs = [];

    if (useInMemory) {
      certs = store.getAllCertificates();
    } else {
      const snapshot = await db.collection("certificates").get();
      snapshot.forEach((doc) => {
        certs.push({ certificateId: doc.id, ...doc.data() });
      });
    }

    return res.json({ certificates: certs, total: certs.length });
  } catch (error) {
    console.error("Error fetching certificates:", error);
    return res.status(500).json({ error: "Failed to fetch certificates" });
  }
});

/**
 * GET /api/certificates/:id
 * Get a single certificate by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let certData = null;

    if (useInMemory) {
      certData = store.getCertificate(id);
    } else {
      const doc = await db.collection("certificates").doc(id).get();
      if (doc.exists) {
        certData = { certificateId: doc.id, ...doc.data() };
      }
    }

    if (!certData) {
      return res.status(404).json({ error: "Certificate not found" });
    }

    return res.json(certData);
  } catch (error) {
    console.error("Error fetching certificate:", error);
    return res.status(500).json({ error: "Failed to fetch certificate" });
  }
});

module.exports = router;
