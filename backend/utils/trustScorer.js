/**
 * Trust Score Calculator
 * Analyzes certificate data and assigns a trust score (0-100)
 */

// List of recognized/trusted institutions
const RECOGNIZED_INSTITUTIONS = [
  'indian institute of technology',
  'national institute of technology',
  'bits pilani',
  'jntu',
  'delhi university',
  'vishnu institute of technology',
  'stanford university',
  'mit',
  'harvard university',
  'iit',
  'nit',
  'iiit',
  'anna university',
  'osmania university',
  'andhra university',
];

/**
 * Calculate trust score for a certificate
 * @param {Object} cert - Certificate data
 * @returns {{ trustScore: number, anomalies: string[] }}
 */
function calculateTrustScore(cert) {
  let score = 100;
  const anomalies = [];

  // Check 1: Missing essential fields (-20 each)
  if (!cert.holderName || cert.holderName.trim() === '') {
    score -= 20;
    anomalies.push('Missing holder name');
  }
  if (!cert.institution || cert.institution.trim() === '') {
    score -= 25;
    anomalies.push('Missing institution');
  }
  if (!cert.course || cert.course.trim() === '') {
    score -= 15;
    anomalies.push('Missing course name');
  }
  if (!cert.issueDate || cert.issueDate.trim() === '') {
    score -= 20;
    anomalies.push('Missing issue date');
  }
  if (!cert.registrationNumber || cert.registrationNumber.trim() === '') {
    score -= 15;
    anomalies.push('Missing registration number');
  }
  if (!cert.grade || cert.grade.trim() === '') {
    score -= 5;
    anomalies.push('Missing grade');
  }

  // Check 2: Date inconsistencies
  if (cert.issueDate) {
    const issueDate = new Date(cert.issueDate);
    const now = new Date();

    // Future date
    if (issueDate > now) {
      score -= 30;
      anomalies.push('Future issue date');
    }

    // Unreasonably old (before 1900)
    if (issueDate.getFullYear() < 1900) {
      score -= 20;
      anomalies.push('Unreasonably old issue date');
    }
  }

  // Check 3: Expiry date checks
  if (cert.expiryDate) {
    const expiryDate = new Date(cert.expiryDate);
    const now = new Date();

    if (expiryDate < now) {
      score -= 10;
      anomalies.push('Certificate has expired');
    }

    if (cert.issueDate) {
      const issueDate = new Date(cert.issueDate);
      if (expiryDate <= issueDate) {
        score -= 20;
        anomalies.push('Expiry date is before or equal to issue date');
      }
    }
  }

  // Check 4: Institution recognition
  if (cert.institution) {
    const instLower = cert.institution.toLowerCase();
    const isRecognized = RECOGNIZED_INSTITUTIONS.some(
      (inst) => instLower.includes(inst) || inst.includes(instLower)
    );
    if (!isRecognized) {
      score -= 15;
      anomalies.push('Unrecognized institution');
    }
  }

  // Check 5: Registration number format
  if (cert.registrationNumber) {
    const regNum = cert.registrationNumber;
    // Check for suspicious patterns
    if (regNum.toLowerCase().includes('fake') || regNum.toLowerCase().includes('test')) {
      score -= 20;
      anomalies.push('Suspicious registration format');
    }
  }

  // Check 6: Certificate status
  if (cert.status === 'revoked') {
    score -= 30;
    anomalies.push('Certificate revoked by institution');
  }

  // Ensure score is between 0 and 100
  score = Math.max(0, Math.min(100, score));

  return { trustScore: score, anomalies };
}

module.exports = { calculateTrustScore };
