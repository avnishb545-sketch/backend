# Experiment 13A – MongoDB and Express Authentication

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Course Outcome:** CO3 – Develop and implement backend systems

## Overview
Persistent authentication service built with Express, Mongoose, `bcryptjs` (10-round pre-save password hashing), `express-session` cookies, password projection exclusions (`select: false`), and a protected `/dashboard` route.

## How to Run
Ensure `mongod` is running locally on port `27017`, then:
```bash
cd LAB/MongoDB-Auth
npm install
npm run dev
```
The service listens on **http://localhost:4000**.
