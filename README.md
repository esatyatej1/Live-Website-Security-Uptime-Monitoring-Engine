# 🌐 Live Website Security & Uptime Monitoring Engine

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18.0-61DAFB.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688.svg)](https://fastapi.tiangolo.com/)

> **“A real-time website monitoring and security observability engine designed for SOC and DevOps teams, combining uptime tracking with security posture analysis.”**

---

## 🚀 Overview

The **Live Website Security & Uptime Monitoring Engine** is a high-performance, modular system designed to give you a 360-degree view of your web infrastructure's health. It doesn't just tell you if your site is up; it tells you if it's *safe*.

By combining traditional uptime checks with deep security header analysis, SSL health monitoring, and AI-driven root cause analysis, this engine serves as a vital tool for modern SOC and DevOps teams.

---

## 🔥 Key Features

### ⚡ Core Capabilities
*   **Real-time Uptime Monitoring:** High-frequency HTTP/HTTPS checks with sub-second response time tracking.
*   **SSL/TLS Health:** Monitoring for certificate expiry, issuer validity, and chain integrity.
*   **Security Posture Analysis:** Deep scans for essential security headers (CSP, HSTS, X-Frame-Options, etc.).
*   **Incident Timeline:** Automatically generated logs of outages and performance dips.

### 🚀 Advanced Observability
*   **Port Scanning:** Basic checks for open services to detect misconfigured exposures.
*   **Subdomain Discovery:** Lightweight engine to discover and track associated assets.
*   **Risk Scoring:** A proprietary algorithm (0–100) that balances availability with security compliance.

### 🤖 AI Add-on (The Signature Move)
*   **Root Cause Suggestion:** Uses heuristics to identify if a failure is likely DNS, Server-side, or Network-related.
*   **Auto-generated Summaries:** Human-readable incident reports for quick triage.

---

## 📊 Dashboard Preview

![Modern Monitoring Dashboard](file:///C:/Users/Asus/.gemini/antigravity/brain/32527fbf-84e4-4a9b-a787-79b2a6e7c92e/dashboard_mockup_1773875087471.png)

| Live Status | Response Time | Security Score |
| :---: | :---: | :---: |
| 🟢 **UP** | 120ms | **85/100** |

---

## 🛠️ Tech Stack

*   **Backend:** FastAPI (Python) - High-performance asynchronous API.
*   **Frontend:** React (Vite) + Vanilla CSS - Sleek, premium dashboard.
*   **Monitoring Engine:** `requests`, `socket`, `ssl`, and `whois` for deep inspection.
*   **Charts:** Recharts for real-time performance visualization.

---

## ⚙️ Quick Start

### 1. Prerequisite
*   Python 3.9+
*   Node.js 18+

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python main.py
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🛡️ Security Posture Checks
The engine validates the presence and configuration of:
- [x] Content-Security-Policy (CSP)
- [x] HTTP Strict-Transport-Security (HSTS)
- [x] X-Frame-Options
- [x] X-Content-Type-Options
- [x] Referrer-Policy

---

## 📄 License
Distributed under the **Apache License 2.0**. See `LICENSE` for more information.

---

## 💡 Strategic Insight
This project demonstrates the convergence of **SOC + DevOps + AI**. It’s built to be extensible, making it a perfect module for larger security orchestration platforms.

---

*Built with ❤️ by Antigravity*
