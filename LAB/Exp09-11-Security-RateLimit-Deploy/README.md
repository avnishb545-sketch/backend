# Experiment 09, 10 & 11 (Backend) – Security, Rate Limiting & Deployment

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Course Outcome:** CO3 – Develop and implement backend systems

## Overview
Demonstrates production hardening for Node.js/Express backends: environment management with `dotenv`, HTTP security headers via `helmet`, explicit `cors` allowlists, multi-tier throttling via `express-rate-limit`, `/health` probes, and Docker Compose containerization.

## Directory Structure
```text
Exp09-11-Security-RateLimit-Deploy/
├── server.js
├── package.json
├── .env.example
├── Dockerfile
└── docker-compose.yml
```

## How to Run Locally
```bash
cd LAB/Exp09-11-Security-RateLimit-Deploy
cp .env.example .env
npm install
npm run dev
```
Open **http://localhost:3009/health**.

## How to Run with Docker
```bash
docker compose up --build
```
