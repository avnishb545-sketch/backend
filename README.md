# Backend Development – UPES 2026

**Author:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Course:** B.Tech CSE (5th Semester) | Backend Development (`CSFS3008P`) | UPES, Dehradun  
**Live Portal:** [https://avnishb545-sketch.github.io/backend/](https://avnishb545-sketch.github.io/backend/)  
**Repository:** [https://github.com/avnishb545-sketch/backend](https://github.com/avnishb545-sketch/backend)

---

## Repository Overview

This repository holds **17 laboratory experiments**, **7 theory unit implementations**, **2 assignments**, a full **Content Management System**, and a **containerized PBL project** for the Backend Development course. Every directory has a dedicated webpage or documentation page hosted on GitHub Pages.

| Section | Count | Coverage |
|---|---|---|
| Laboratory Experiments | **17 folders** | HTML5, CSS, Responsive, Bootstrap, Tailwind, JS, ES6, Express, EJS, REST, JWT, AJAX, jQuery, Security, MongoDB, PostgreSQL, Django, Socket.IO |
| Theory Units | **7 units** | Units 1–5 with live demo pages |
| Assignments | **2** | Notes App (5/5 tests) + PostgreSQL/MongoDB JSONB |
| CMS Project | **1** | Node.js + Express + MongoDB + EJS |
| PBL Project | **1** | FastAPI + Docker + GitHub Actions CI/CD |

---

## 1. Laboratory Experiments (`LAB/`)

Practical implementations covering the full UPES Backend Development Lab Manual — frontend structure, CSS frameworks, JavaScript & ES6, AJAX/XML/JSON & jQuery, Node.js, Express, EJS, REST APIs, JWT authentication, security hardening, MongoDB, PostgreSQL, Django, and real-time WebSockets.

### Frontend & JavaScript Experiments

| Experiment | Title | Webpage / Docs | Core Focus |
|---|---|---|---|
| **Exp 01** | HTML5 Elements | [Open Webpage](LAB/ExpHTML5/) | Semantic structure, forms, Canvas, SVG, native dialog & media |
| **Exp 02** | CSS Types and Selectors | [Open Webpage](LAB/CSS/) | Cascading order, specificity, Flexbox, CSS Grid, keyframe animations |
| **Exp 03** | Responsive Web Design | [Open Webpage](LAB/ExpResponsive/) | Media queries, `clamp()` typography, CSS Grid, mobile-first layout |
| **Exp 04** | Bootstrap vs Tailwind CSS | [Open Webpage](LAB/exp04-bootstrap-tailwind/) · [Docs](LAB/exp04-bootstrap-tailwind/README.md) | Bootstrap 5.3 vs Tailwind CSS breakpoints and component patterns |
| **Exp 05** | JS Arrays, Objects & Functions | [Open Webpage](LAB/exp05-js-arrays-objects-functions/) · [Docs](LAB/exp05-js-arrays-objects-functions/README.md) | Array/object methods, closures, Student Data Management Utility |
| **Exp 07 & 08** | ES6 Modules, DOM Manipulation & Events | [Open Webpage](LAB/exp07-08-es6-dom-events/) · [To-Do App](LAB/exp07-08-es6-dom-events/todo/) | ES6 `import`/`export`, classes, async/await, DOM updates, event delegation |
| **Exp 09–11** | AJAX, XML, JSON, jQuery & Node HTTP API | [Open Webpage](LAB/Experiment09_11/) · [Docs](LAB/Experiment09_11/README.md) | `Fetch API`, `DOMParser` XML, `jQuery $.ajax`, `/api/students` & `/api/courses` |

### Backend & Node.js Experiments

| Experiment | Title | Docs | Core Focus |
|---|---|---|---|
| **Exp 04** | Express Middleware | [View Docs](LAB/Exp04-Middleware/) | Request logger, token auth guard, centralized error pipeline |
| **Exp 05** | EJS Templating Engine | [View Docs](LAB/Exp05-EJS-Templating/) | Server-side rendering, dynamic views, form submissions |
| **Exp 07 & 08** | RESTful API and JWT Authentication | [View Docs](LAB/Exp07-REST-API-and-Auth/) | Complete CRUD API, `bcryptjs` password hashing, JSON Web Tokens |
| **Exp 09–11** | Security, Rate Limiting & Docker Deploy | [View Docs](LAB/Exp09-11-Security-RateLimit-Deploy/) | Helmet headers, CORS policies, `express-rate-limit`, Docker Compose |
| **Exp 12** | Node.js, Express and EJS | [View Docs](LAB/NodeJS-Express-EJS/) | Route parameters, query strings, POST body parsing, 404 handling |
| **Exp 13A** | MongoDB Authentication | [View Docs](LAB/MongoDB-Auth/) | Mongoose models, session-based auth, password projection |
| **Exp 14** | PostgreSQL Relational Database | [View Docs](LAB/PostgreSQL/) | Schema constraints, SQL CRUD, `GROUP BY` aggregations, indexing |
| **Exp 15** | Django To-Do Application | [View Docs](LAB/django_todo_app/) | Django MVT, `Task` model CRUD, static files, modular template partials |
| **Exp 15** | Real-time Chat with Socket.IO | [View Docs](LAB/Exp15-Realtime-Chat-SocketIO/) | WebSockets, event broadcasting, live client presence tracking |

Open the full [Laboratory Experiments Index](LAB/) for setup steps, directory trees, and test commands.

---

## 2. Content Management System (`LAB/EXP1/`)

A server-side rendered **Content Management System (MyCMS)** built with **Node.js**, **Express 5**, **MongoDB**, and **EJS** templates — connected to a local MongoDB instance (`cms_lab` database, `posts` collection).

| Route | Method | Description |
|---|---|---|
| `/` | `GET` | Lists all stored entries sorted by `createdAt` descending |
| `/new` | `GET` | Render the create-post form |
| `/posts` | `POST` | Persist a new titled entry with author metadata |
| `/posts/:id` | `GET` | Detailed view querying via BSON `ObjectId` with 404 fallback |
| `/posts/:id/edit` | `GET` + `POST` | Edit and update an existing entry |
| `/posts/:id/delete` | `POST` | Delete an entry from the database |

Open the [CMS Project Page](LAB/EXP1/) for route tables, directory layout, and setup steps.

---

## 3. Theory Unit Codes and Assignments (`Theory/`)

Seven unit-wise backend implementations spanning Units 1 through 5, each with a **live demo page** and full documentation:

| Unit | Topic | Demo | Docs |
|---|---|---|---|
| **Unit 1** | HTTP, Cookies, Sessions and REST API | [Live Demo](Theory/Unit1-Sessions-Cookies-API/demo.html) | [Docs](Theory/Unit1-Sessions-Cookies-API/) |
| **Unit 2** | SQL Schema, 3NF Normalization and Indexing | [Live Demo](Theory/Unit2-SQL-Schema-Optimization/demo.html) | [Docs](Theory/Unit2-SQL-Schema-Optimization/) |
| **Unit 2** | REST API Versioning and RBAC | [Live Demo](Theory/Unit2-REST-Versioning-RBAC/demo.html) | [Docs](Theory/Unit2-REST-Versioning-RBAC/) |
| **Unit 3** | Third-Party API Integration and TTL Caching | [Live Demo](Theory/Unit3-Caching-ThirdParty-API/demo.html) | [Docs](Theory/Unit3-Caching-ThirdParty-API/) |
| **Unit 4** | Docker, CI/CD Pipeline and Health Monitoring | [Live Demo](Theory/Unit4-Docker-CICD-Monitoring/demo.html) | [Docs](Theory/Unit4-Docker-CICD-Monitoring/) |
| **Unit 5** | Microservices Service Discovery and Async Events | [Live Demo](Theory/Unit5-Microservices-Discovery/demo.html) | [Docs](Theory/Unit5-Microservices-Discovery/) |
| **Unit 5** | Serverless FaaS and Performance Profiling | [Live Demo](Theory/Unit5-Serverless-Profiling/demo.html) | [Docs](Theory/Unit5-Serverless-Profiling/) |

Also includes both course theory assignments:

- **Assignment 1:** [Persistent Notes App Report](Theory/assignment01-notes-app/README.md) · [Live Notes App](Theory/assignment01-notes-app/)
- **Assignment 2:** [PostgreSQL JSONB Report](Theory/590016871assignment2.m/590016871assignment2.md) · [SQL & MongoDB Script Viewer](Theory/590016871assignment2.m/viewer.html)

Open the [Theory Coursework Index](Theory/) for full details across all units.

---

## 4. Assignments (`ASSIGNMENTS/`)

| Assignment | Title | Live App | Report |
|---|---|---|---|
| **Assignment 1** | Persistent Notes App — `5/5` tests passing | [Live App](ASSIGNMENTS/Assignment1/) | [Report](ASSIGNMENTS/Assignment1/README.md) |
| **Assignment 2** | PostgreSQL JSONB vs MongoDB Comparison | [Script Viewer](ASSIGNMENTS/Assignment2/viewer.html) | [Report](ASSIGNMENTS/Assignment2/README.md) |

---

## 5. PBL Task — DockerAPI (`PBL/DockerAPI/`)

**PBL Assignment – DockerAPI (Containerized FastAPI Student Management Service)**

A containerized Student Management API built with **FastAPI**, tested automatically with **pytest**, and deployed through a **GitHub Actions CI/CD pipeline** to Docker Hub.

- **Repository:** [avnishb545-sketch/backend – PBL/DockerAPI](https://github.com/avnishb545-sketch/backend/tree/main/PBL/DockerAPI)
- **Docker Hub Image:** `avnishb545/student-api`
- **Live Hosted URL:** [Student Management API](https://avnishb545-sketch.github.io/backend/PBL/)
- **CI/CD Workflow:** [`.github/workflows/ci.yml`](https://github.com/avnishb545-sketch/backend/blob/main/.github/workflows/ci.yml)

### What Was Implemented

| Component | File | Description |
|---|---|---|
| FastAPI Application | [`main.py`](PBL/DockerAPI/main.py) | Stateless Student Management API — `/`, `/health`, full CRUD under `/students`, request logging middleware |
| Automated Testing | [`automationTesting.py`](PBL/DockerAPI/automationTesting.py) | Verifies all endpoints and 404 responses using FastAPI `TestClient` and `pytest` |
| Containerization | [`Dockerfile`](PBL/DockerAPI/Dockerfile) · [`docker-compose.yml`](PBL/DockerAPI/docker-compose.yml) | `python:3.12-slim` base image, `/health` check, single-command orchestration |
| CI/CD Pipeline | [`ci.yml`](https://github.com/avnishb545-sketch/backend/blob/main/.github/workflows/ci.yml) | Runs `pytest`, Django tests, and Node.js test suites on push to `main`, then builds Docker image |
| Architecture Diagrams | [`PBL/`](PBL/) | Pipeline diagram (`architecture.svg`), endpoint matrix (`api-endpoints.svg`), `pytest` output preview |

---

## Technologies Used

- **Frontend:** HTML5, CSS3, Bootstrap 5, Tailwind CSS, JavaScript (ES6+), jQuery
- **Backend:** Node.js, Express.js (v5), Python, FastAPI, Django
- **Real-time:** Socket.IO (WebSockets)
- **Templating:** EJS, Django Templates, Jinja2
- **Databases:** MongoDB (Mongoose), PostgreSQL, SQLite
- **Auth & Security:** Sessions, Cookies, JWT, bcrypt, RBAC, Helmet, CORS, Rate Limiting
- **DevOps:** Docker, Docker Compose, GitHub Actions CI/CD
- **Testing:** pytest, FastAPI TestClient, Node.js test suites
