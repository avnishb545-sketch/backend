# Experiment 07 & 08 (Backend) – RESTful API and JWT Authentication

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Course Outcome:** CO3 – Develop and implement backend systems

## Overview
Combines a full REST API for managing a books catalog with token-based JSON Web Token (JWT) authentication and `bcryptjs` password hashing. Public clients can list and inspect books; creating, updating, or deleting requires a valid `Authorization: Bearer <token>` header.

## Directory Structure
```text
Exp07-REST-API-and-Auth/
├── server.js
├── package.json
└── .env.example
```

## How to Run
```bash
cd LAB/Exp07-REST-API-and-Auth
cp .env.example .env
npm install
npm run dev
```
The service listens at **http://localhost:3007**.

## Route Reference
| Method | Route | Access | Description |
|---|---|---|---|
| `POST` | `/auth/login` | Public | Validates credentials and returns signed JWT |
| `GET` | `/auth/me` | Protected | Verifies Bearer token and returns user claims |
| `GET` | `/api/books` | Public | Lists books; supports `?author=` filtering |
| `GET` | `/api/books/:id` | Public | Returns a single book record by ID |
| `POST` | `/api/books` | Protected | Creates a new book record |
| `PUT` | `/api/books/:id` | Protected | Updates attributes of an existing book |
| `DELETE` | `/api/books/:id` | Protected | Removes a book from the catalog |
