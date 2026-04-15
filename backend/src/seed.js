/**
 * Seed Script
 * Populates Firestore with dummy certificate data.
 * Run with: npm run seed
 *
 * Note: Requires valid Firebase credentials in .env
 */

const dotenv = require("dotenv");
dotenv.config();

const admin = require("firebase-admin");

// Initialize Firebase
if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  const serviceAccount = require(process.env.GOOGLE_APPLICATION_CREDENTIALS);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
} else if (process.env.FIREBASE_PROJECT_ID) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
  });
} else {
  console.error("No Firebase credentials found. Cannot seed Firestore.");
  process.exit(1);
}

const db = admin.firestore();

const dummyCertificates = [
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

async function seed() {
  console.log("Seeding Firestore with dummy certificates...");

  const batch = db.batch();

  for (const cert of dummyCertificates) {
    const ref = db.collection("certificates").doc(cert.certificateId);
    batch.set(ref, cert);
  }

  await batch.commit();
  console.log(`Successfully seeded ${dummyCertificates.length} certificates.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
