/**
 * In-Memory Certificate Store
 * Used as a fallback when Firestore credentials are not configured.
 * Pre-loaded with dummy certificate data for development/demo purposes.
 */

const certificates = new Map();

// Dummy dataset of certificates
const dummyData = [
  {
    certificateId: "CERT-2024-001",
    holderName: "Ananya Sharma",
    institution: "Indian Institute of Technology, Delhi",
    course: "B.Tech Computer Science",
    issueDate: "2024-06-15",
    expiryDate: "2028-06-15",
    grade: "A+",
    registrationNumber: "IIT-D-2020-CS-1042",
    status: "valid",
    issuedBy: "Dr. Ramesh Kumar, Dean of Academics",
  },
  {
    certificateId: "CERT-2024-002",
    holderName: "Rahul Verma",
    institution: "National Institute of Technology, Warangal",
    course: "M.Tech Data Science",
    issueDate: "2024-05-20",
    expiryDate: "2028-05-20",
    grade: "A",
    registrationNumber: "NIT-W-2022-DS-0587",
    status: "valid",
    issuedBy: "Prof. Suresh Reddy, Head of Department",
  },
  {
    certificateId: "CERT-2024-003",
    holderName: "Priya Patel",
    institution: "Vishnu Institute of Technology",
    course: "B.Tech Information Technology",
    issueDate: "2024-07-01",
    expiryDate: "2028-07-01",
    grade: "A",
    registrationNumber: "VIT-2020-IT-0234",
    status: "valid",
    issuedBy: "Dr. Lakshmi Narayana, Principal",
  },
  {
    certificateId: "CERT-2023-004",
    holderName: "Vikram Singh",
    institution: "Delhi University",
    course: "MBA Finance",
    issueDate: "2023-04-10",
    expiryDate: "2027-04-10",
    grade: "B+",
    registrationNumber: "DU-2021-MBA-1890",
    status: "valid",
    issuedBy: "Dr. Meera Gupta, Vice Chancellor",
  },
  {
    certificateId: "CERT-2024-005",
    holderName: "Sneha Reddy",
    institution: "JNTU Hyderabad",
    course: "B.Tech Electronics",
    issueDate: "2024-06-30",
    expiryDate: "2028-06-30",
    grade: "A+",
    registrationNumber: "JNTU-H-2020-ECE-0742",
    status: "valid",
    issuedBy: "Prof. Venkat Rao, Registrar",
  },
  {
    certificateId: "CERT-2022-006",
    holderName: "Amit Kumar",
    institution: "Birla Institute of Technology",
    course: "B.Sc Physics",
    issueDate: "2022-05-15",
    expiryDate: "2026-05-15",
    grade: "B",
    registrationNumber: "BIT-2019-PHY-0321",
    status: "valid",
    issuedBy: "Dr. Sanjay Mishra, Dean",
  },
  {
    certificateId: "CERT-2024-007",
    holderName: "Kavya Nair",
    institution: "Anna University",
    course: "M.Sc Artificial Intelligence",
    issueDate: "2024-08-01",
    expiryDate: "2028-08-01",
    grade: "A+",
    registrationNumber: "AU-2022-AI-0156",
    status: "valid",
    issuedBy: "Dr. Tamil Selvan, HOD",
  },
  {
    certificateId: "CERT-FAKE-008",
    holderName: "John Doe",
    institution: "",
    course: "B.Tech Computer Science",
    issueDate: "2025-13-01",
    expiryDate: "2020-01-01",
    grade: "A+",
    registrationNumber: "",
    status: "fake",
    issuedBy: "",
  },
  {
    certificateId: "CERT-FAKE-009",
    holderName: "Jane Smith",
    institution: "Unknown University XYZ",
    course: "",
    issueDate: "2024-06-15",
    expiryDate: "2024-06-15",
    grade: "",
    registrationNumber: "DUPLICATE-001",
    status: "fake",
    issuedBy: "Self Signed",
  },
  {
    certificateId: "CERT-2024-010",
    holderName: "Rohan Mehta",
    institution: "IIM Ahmedabad",
    course: "PGP Management",
    issueDate: "2024-03-25",
    expiryDate: "2028-03-25",
    grade: "A",
    registrationNumber: "IIM-A-2022-PGP-0089",
    status: "valid",
    issuedBy: "Prof. Ashish Nanda, Director",
  },
];

/**
 * Initialize the in-memory store with dummy data
 */
function initStore() {
  dummyData.forEach((cert) => {
    certificates.set(cert.certificateId, cert);
  });
  console.log(`In-memory store initialized with ${certificates.size} certificates`);
}

/**
 * Get a certificate by ID
 */
function getCertificate(certificateId) {
  return certificates.get(certificateId) || null;
}

/**
 * Get all certificates
 */
function getAllCertificates() {
  return Array.from(certificates.values());
}

/**
 * Add a new certificate
 */
function addCertificate(cert) {
  certificates.set(cert.certificateId, cert);
  return cert;
}

// Initialize on load
initStore();

module.exports = {
  getCertificate,
  getAllCertificates,
  addCertificate,
  certificates,
};
