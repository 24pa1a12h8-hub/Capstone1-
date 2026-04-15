/**
 * Certificate Verification Service
 * Contains the fake detection logic and trust score calculation.
 *
 * Trust Score Breakdown (0-100):
 *  - Institution validity:   25 points
 *  - Date consistency:       25 points
 *  - Data completeness:      25 points
 *  - Duplicate check:        15 points
 *  - Issuer verification:    10 points
 */

// Known legitimate institutions for validation
const KNOWN_INSTITUTIONS = [
  "Indian Institute of Technology, Delhi",
  "Indian Institute of Technology, Bombay",
  "Indian Institute of Technology, Madras",
  "National Institute of Technology, Warangal",
  "Vishnu Institute of Technology",
  "Delhi University",
  "JNTU Hyderabad",
  "Birla Institute of Technology",
  "Anna University",
  "IIM Ahmedabad",
  "IIM Bangalore",
  "IISc Bangalore",
];

/**
 * Analyze a certificate and return a trust score with detailed anomalies.
 * @param {Object} certData - The certificate data to verify
 * @returns {Object} Verification result with score and anomalies
 */
function analyzeCertificate(certData) {
  const anomalies = [];
  let score = 100;

  // 1. Check data completeness (25 points)
  const requiredFields = [
    "holderName",
    "institution",
    "course",
    "issueDate",
    "registrationNumber",
  ];
  const missingFields = requiredFields.filter(
    (field) => !certData[field] || certData[field].trim() === ""
  );

  if (missingFields.length > 0) {
    const penalty = Math.min(25, missingFields.length * 8);
    score -= penalty;
    anomalies.push({
      type: "MISSING_DATA",
      severity: "high",
      message: `Missing required fields: ${missingFields.join(", ")}`,
    });
  }

  // 2. Check date consistency (25 points)
  if (certData.issueDate) {
    const issueDate = new Date(certData.issueDate);
    const now = new Date();

    // Check for invalid date format
    if (isNaN(issueDate.getTime())) {
      score -= 25;
      anomalies.push({
        type: "INVALID_DATE",
        severity: "critical",
        message: "Issue date is not a valid date format",
      });
    } else {
      // Check if issue date is in the future
      if (issueDate > now) {
        score -= 15;
        anomalies.push({
          type: "FUTURE_DATE",
          severity: "high",
          message: "Certificate issue date is in the future",
        });
      }

      // Check if expiry is before issue date
      if (certData.expiryDate) {
        const expiryDate = new Date(certData.expiryDate);
        if (expiryDate <= issueDate) {
          score -= 20;
          anomalies.push({
            type: "DATE_INCONSISTENCY",
            severity: "critical",
            message: "Expiry date is on or before the issue date",
          });
        }
      }
    }
  }

  // 3. Check institution validity (25 points)
  if (certData.institution) {
    const isKnown = KNOWN_INSTITUTIONS.some(
      (inst) => inst.toLowerCase() === certData.institution.toLowerCase()
    );
    if (!isKnown) {
      score -= 15;
      anomalies.push({
        type: "UNKNOWN_INSTITUTION",
        severity: "medium",
        message: `Institution "${certData.institution}" is not in verified database`,
      });
    }
  }

  // 4. Check issuer verification (10 points)
  if (!certData.issuedBy || certData.issuedBy.trim() === "") {
    score -= 10;
    anomalies.push({
      type: "NO_ISSUER",
      severity: "medium",
      message: "Certificate does not have a verified issuer",
    });
  } else if (certData.issuedBy.toLowerCase() === "self signed") {
    score -= 10;
    anomalies.push({
      type: "SELF_SIGNED",
      severity: "high",
      message: "Certificate is self-signed, not issued by an authority",
    });
  }

  // 5. Check registration number format (15 points)
  if (certData.registrationNumber) {
    if (certData.registrationNumber.startsWith("DUPLICATE")) {
      score -= 15;
      anomalies.push({
        type: "DUPLICATE_CERTIFICATE",
        severity: "critical",
        message: "Certificate registration number flagged as duplicate",
      });
    }
  }

  // Ensure score doesn't go below 0
  score = Math.max(0, score);

  // Determine status
  const status = score >= 60 ? "valid" : "fake";
  const validity =
    score >= 80
      ? "Highly Trusted"
      : score >= 60
        ? "Moderately Trusted"
        : score >= 40
          ? "Suspicious"
          : "Likely Fake";

  return {
    status,
    trustScore: score,
    details: {
      institution: certData.institution || "Unknown",
      holderName: certData.holderName || "Unknown",
      course: certData.course || "Unknown",
      issueDate: certData.issueDate || "Unknown",
      expiryDate: certData.expiryDate || "Unknown",
      grade: certData.grade || "N/A",
      registrationNumber: certData.registrationNumber || "Unknown",
      issuedBy: certData.issuedBy || "Unknown",
      validity,
      anomalies,
    },
  };
}

module.exports = { analyzeCertificate };
