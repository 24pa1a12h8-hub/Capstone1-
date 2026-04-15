# TrustChain+ — Fake Certificate Verification Platform

A responsive web application for verifying the authenticity of certificates using trust-based scoring. Built with React.js, Tailwind CSS, Node.js/Express, and Firestore.

![TrustChain+](https://img.shields.io/badge/TrustChain+-Verification-0d9488?style=for-the-badge)

---

## Features

- **Instant Certificate Verification** — Verify any certificate in under 3 seconds
- **Trust-Based Scoring (0–100)** — Quantified scores based on multiple risk indicators
- **QR Code Support** — Generate and decode QR codes for certificates
- **Fake Detection Logic** — Checks for missing data, date inconsistencies, duplicates, unknown institutions
- **Modern SaaS UI** — Desktop-first, responsive design with teal/green theme
- **Dummy Dataset** — Pre-loaded with 10 sample certificates (valid and fake)

---

## Tech Stack

| Layer     | Technology               |
|-----------|--------------------------|
| Frontend  | React.js + Tailwind CSS  |
| Backend   | Node.js + Express        |
| Database  | Firestore (with in-memory fallback) |
| QR Codes  | `qrcode` library         |
| Icons     | Lucide React             |

---

## Project Structure

```
Capstone1-/
├── backend/
│   ├── src/
│   │   ├── index.js              # Express server entry point
│   │   ├── seed.js               # Firestore seed script
│   │   ├── config/
│   │   │   └── firebase.js       # Firebase/Firestore configuration
│   │   ├── routes/
│   │   │   ├── certificates.js   # Certificate verification endpoints
│   │   │   └── qr.js             # QR code generation/decode endpoints
│   │   ├── services/
│   │   │   └── verificationService.js  # Fake detection & trust scoring
│   │   └── store/
│   │       └── inMemoryStore.js  # In-memory certificate store with dummy data
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Root component
│   │   ├── main.jsx              # Entry point
│   │   ├── index.css             # Global styles + Tailwind
│   │   ├── api.js                # API service layer
│   │   └── components/
│   │       ├── Navbar.jsx        # Sticky navigation bar
│   │       ├── Hero.jsx          # Hero section with CTA
│   │       ├── TrustScoreRing.jsx # Animated circular score display
│   │       ├── HowItWorks.jsx    # 3-step horizontal timeline
│   │       ├── VerifySection.jsx # Interactive verification form
│   │       ├── Features.jsx      # Feature cards grid
│   │       ├── Solutions.jsx     # Target audience cards
│   │       ├── CTA.jsx           # Call to action section
│   │       └── Footer.jsx        # Site footer
│   ├── .env
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## Setup Instructions

### Prerequisites

- Node.js >= 18
- npm >= 9

### 1. Clone the repository

```bash
git clone https://github.com/24pa1a12h8-hub/Capstone1-.git
cd Capstone1-
```

### 2. Start the backend

```bash
cd backend
npm install
npm run dev
```

The backend runs on `http://localhost:5000`. By default it uses an **in-memory store** with pre-loaded dummy data — no Firestore credentials needed for development.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` with a proxy to the backend API.

### 4. (Optional) Connect to Firestore

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Generate a service account key and save it as `backend/serviceAccountKey.json`
4. Create `backend/.env`:
   ```
   GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json
   PORT=5000
   ```
5. Seed the database:
   ```bash
   cd backend
   npm run seed
   ```

---

## API Endpoints

### POST `/api/certificates/verify`

Verify a certificate by ID.

**Request:**
```json
{
  "certificateId": "CERT-2024-001"
}
```

**Response:**
```json
{
  "status": "valid",
  "trustScore": 100,
  "details": {
    "institution": "Indian Institute of Technology, Delhi",
    "holderName": "Ananya Sharma",
    "course": "B.Tech Computer Science",
    "issueDate": "2024-06-15",
    "validity": "Highly Trusted",
    "anomalies": []
  }
}
```

### GET `/api/certificates`

List all certificates in the database.

### GET `/api/certificates/:id`

Get a single certificate by ID.

### POST `/api/qr/generate`

Generate a QR code for a certificate.

### POST `/api/qr/decode`

Decode QR data and verify the embedded certificate.

---

## Demo Certificate IDs

| ID              | Status | Description                     |
|-----------------|--------|---------------------------------|
| CERT-2024-001   | Valid  | IIT Delhi — B.Tech CS           |
| CERT-2024-002   | Valid  | NIT Warangal — M.Tech DS        |
| CERT-2024-003   | Valid  | Vishnu IT — B.Tech IT           |
| CERT-2023-004   | Valid  | Delhi University — MBA Finance  |
| CERT-FAKE-008   | Fake   | Missing data, invalid dates     |
| CERT-FAKE-009   | Fake   | Unknown institution, duplicate  |
| CERT-2024-010   | Valid  | IIM Ahmedabad — PGP Management  |

---

## License

MIT
