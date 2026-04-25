# 🛡️ DarkShield: Advanced Dark Web Threat Monitor

**DarkShield** is a high-performance, full-stack security platform and browser extension designed to proactively monitor, analyze, and block emerging dark web threats in real-time. Built with a stunning glassmorphism UI and a secure Node.js backend, it serves as both an active shield against malicious URLs and an intelligence dashboard for security analysts.

## ✨ Key Features

- **🚨 Active Threat Blocking**: A Manifest V3 Chrome Extension injects a content script that intercepts web navigation. If a user attempts to visit a known malicious domain from the threat feed, the extension instantly blocks the page with a full-screen warning.
- **🔔 Live Desktop Notifications**: A background service worker polls the backend API to alert users instantly via native desktop notifications when a new `CRITICAL` threat is detected.
- **🔐 Secure Authentication System**: Complete JWT-based user authentication with bcrypt password hashing, allowing security analysts to maintain private profiles and secure access.
- **📊 Real-Time Intelligence Dashboard**: A beautiful, animated React dashboard featuring live telemetry, Risk Distribution donut charts (Chart.js), and historical search alerts.
- **📄 Automated PDF Reporting**: Generates heavily formatted, professional PDF security reports of blocked threats instantly in the browser.
- **🏰 Backend Security Fortress**: The Node.js API is hardened with Express Rate Limiting (DDoS protection), Helmet (HTTP header security), strict CORS policies, and JWT route protection.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, React Router, Chart.js, jsPDF, Lucide Icons, Vanilla CSS (Glassmorphism design).
- **Backend**: Node.js, Express, MongoDB (Mongoose), JSON Web Tokens (JWT), bcryptjs.
- **Extension**: Chrome Extension Manifest V3 (Background Service Workers, Content Scripts, Alarms API).

## 🚀 Installation & Setup

### 1. Start the Backend Server
```bash
cd backend
npm install
npm start
```
*The backend API will run on `http://localhost:5000`.*

### 2. Start the Frontend Web App
```bash
cd frontend
npm install
npm run dev
```
*The web dashboard will be accessible at `http://localhost:5173`.*

### 3. Install the Browser Extension (Crucial for Threat Blocking)
To activate the web-blocking and desktop notification superpowers, you must load the frontend as a Chrome extension.

1. Build the frontend project:
   ```bash
   cd frontend
   npm run build
   ```
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer Mode** in the top right corner.
4. Click **Load unpacked** and select the `frontend/dist` directory.
5. The DarkShield extension is now active! Try visiting a mocked malicious URL (like `evil-corp.ru`) to see the active threat blocker in action.

## 📡 API Documentation
A Swagger UI documentation interface is available for the backend API at `http://localhost:5000/api-docs` (when the server is running).

---
*Developed as a futuristic, proof-of-concept cybersecurity monitoring tool.*
