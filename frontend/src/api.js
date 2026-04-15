/**
 * API Service
 * Handles all HTTP requests to the TrustChain+ backend.
 */

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Verify a certificate by its ID
 * @param {string} certificateId - The certificate ID to verify
 * @returns {Promise<Object>} Verification result with trust score
 */
export async function verifyCertificate(certificateId) {
  const response = await api.post("/api/certificates/verify", {
    certificateId,
  });
  return response.data;
}

/**
 * Get all certificates (for demo listing)
 * @returns {Promise<Object>} List of certificates
 */
export async function getAllCertificates() {
  const response = await api.get("/api/certificates");
  return response.data;
}

/**
 * Generate a QR code for a certificate
 * @param {string} certificateId - The certificate ID
 * @returns {Promise<Object>} QR code data URL and payload
 */
export async function generateQRCode(certificateId) {
  const response = await api.post("/api/qr/generate", { certificateId });
  return response.data;
}

/**
 * Decode QR data and verify the certificate
 * @param {string} qrData - The raw QR data string
 * @returns {Promise<Object>} Verification result
 */
export async function decodeQR(qrData) {
  const response = await api.post("/api/qr/decode", { qrData });
  return response.data;
}

export default api;
