# TrustChain+ - Fake Certificate Verification Platform

A responsive web application for verifying the authenticity of certificates using trust-based scoring. Built with React, Node.js/Express, and MongoDB.

## Tech Stack

- **Frontend:** React.js + Tailwind CSS (Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB (with in-memory fallback)
- **QR Code:** `qrcode` library for generation

## Project Structure

```
Capstone1-/
├── backend/
│   ├── data/
│   │   ├── dummyCertificates.js   # Sample certificate dataset
│   │   └── seed.js                # MongoDB seeder script
│   ├── models/
│   │   └── Certificate.js         # Mongoose certificate model
│   ├── routes/
│   │   └── certificates.js        # API route handlers
│   ├── utils/
│   │   └── trustScorer.js         # Trust score calculation engine
│   ├── server.js                  # Express server entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Sticky navigation bar
│   │   │   ├── Hero.jsx           # Hero section with CTA
│   │   │   ├── HowItWorks.jsx     # 3-step process timeline
│   │   │   ├── Features.jsx       # Feature grid cards
│   │   │   ├── Solutions.jsx      # Solution cards with stats
│   │   │   ├── VerifySection.jsx  # Certificate verification form
│   │   │   ├── CTA.jsx            # Call-to-action section
│   │   │   ├── Footer.jsx         # Site footer
│   │   │   └── TrustScoreRing.jsx # Circular trust score display
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── .env
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm
- MongoDB (optional - app works with in-memory fallback)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file and configure
cp .env.example .env

# (Optional) Seed database with dummy certificates
npm run seed

# Start the server
npm start

# Or start with hot-reload for development
npm run dev
```

The backend server runs on `http://localhost:5000`.

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend runs on `http://localhost:5173`.

### Running Both Together

1. Start the backend in one terminal: `cd backend && npm run dev`
2. Start the frontend in another terminal: `cd frontend && npm run dev`
3. Open `http://localhost:5173` in your browser

## API Endpoints

### POST `/api/verify`

Verify a certificate by its ID.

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
    "certificateId": "CERT-2024-001",
    "holderName": "Arjun Mehta",
    "institution": "Indian Institute of Technology, Delhi",
    "course": "B.Tech Computer Science",
    "grade": "A+",
    "issueDate": "2024-06-15",
    "validity": "Valid",
    "anomalies": ["No anomalies detected"]
  }
}
```

### POST `/api/generate-qr`

Generate a QR code for a certificate.

**Request:**
```json
{
  "certificateId": "CERT-2024-001"
}
```

**Response:**
```json
{
  "status": "success",
  "certificateId": "CERT-2024-001",
  "qrCode": "data:image/png;base64,..."
}
```

### POST `/api/decode-qr`

Decode QR data and verify the certificate.

### GET `/api/certificates`

List all certificates in the database.

## Demo Certificate IDs

| Certificate ID   | Status  | Description                    |
|-----------------|---------|--------------------------------|
| CERT-2024-001   | Valid   | IIT Delhi - B.Tech CS          |
| CERT-2024-002   | Valid   | NIT Warangal - M.Tech DS       |
| CERT-2024-003   | Valid   | Vishnu IT - B.Tech IT          |
| CERT-2024-006   | Fake    | Unknown University (future date)|
| CERT-2024-007   | Fake    | Missing course and grade       |
| CERT-2024-009   | Revoked | Delhi University - Revoked     |
| CERT-2024-010   | Fake    | Missing institution and date   |

## Trust Score Calculation

The trust score (0-100) is calculated based on:

- **Missing fields** (-5 to -25 per field): Checks for holder name, institution, course, issue date, registration number, and grade
- **Date inconsistencies** (-20 to -30): Future dates, unreasonably old dates, expiry before issue
- **Institution recognition** (-15): Cross-references against known institutions
- **Registration format** (-20): Detects suspicious registration number patterns
- **Certificate status** (-30): Revoked certificates receive a penalty

## Features

- Desktop-first responsive design
- Modern SaaS-style UI with teal/green theme
- Instant certificate verification
- Animated circular trust score visualization
- QR code generation for valid certificates
- Loading states and error handling
- Demo certificate quick-select buttons
