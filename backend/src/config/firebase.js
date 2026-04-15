/**
 * Firebase/Firestore Configuration
 * Initializes Firebase Admin SDK and exports Firestore database instance.
 * Falls back to in-memory store if no Firebase credentials are provided.
 */

const admin = require("firebase-admin");

let db = null;
let useInMemory = false;

try {
  // Check for Firebase credentials
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    const serviceAccount = require(process.env.GOOGLE_APPLICATION_CREDENTIALS);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    db = admin.firestore();
    console.log("Connected to Firestore successfully");
  } else if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      }),
    });
    db = admin.firestore();
    console.log("Connected to Firestore successfully");
  } else {
    console.log(
      "No Firebase credentials found. Using in-memory store for development."
    );
    useInMemory = true;
  }
} catch (error) {
  console.warn("Firebase init failed, using in-memory store:", error.message);
  useInMemory = true;
}

module.exports = { db, useInMemory };
