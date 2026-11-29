# Backend Development – UPES 2026

**Author:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Course:** B.Tech CSE | Backend Development (`CSFS3008P`) | UPES, Dehradun  
**Live Portal:** [https://avnishb545-sketch.github.io/backend/](https://avnishb545-sketch.github.io/backend/)  
**Repository:** [https://github.com/avnishb545-sketch/backend](https://github.com/avnishb545-sketch/backend)

---

## Repository Structure

This repository holds my laboratory experiments, theory unit implementations, assignments, and projects for the Backend Development course. Every directory and documentation link opens directly as a webpage on GitHub Pages.

### 1. [Laboratory Experiments (`LAB/`)](LAB/)

Practical implementations covering frontend structure, responsive CSS frameworks, JavaScript data structures, Express.js middleware, templating engines, REST APIs, database integrations (MongoDB & PostgreSQL), Django, security hardening, and real-time WebSockets.

| Experiment | Title | Webpage | Core Focus |
|---|---|---|---|
| **Exp 01** | HTML5 Elements | [Open Webpage](LAB/ExpHTML5/) | Semantic structure, forms, Canvas, SVG, native dialog & media |
| **Exp 02** | CSS Types and Selectors | [Open Webpage](LAB/CSS/) | Cascading order, specificity, Flexbox, CSS Grid, keyframe animations |
| **Exp 03** | Responsive Web Design | [Open Webpage](LAB/ExpResponsive/) | Media queries, `clamp()` typography, mobile-first drawer layout |
| **Exp 04 (UI)** | Bootstrap & Tailwind CSS | [Open Webpage](LAB/exp04-bootstrap-tailwind/) ([Docs](LAB/exp04-bootstrap-tailwind/README.md)) | Bootstrap 5.3 vs Tailwind CSS breakpoints and component patterns |
| **Exp 04 (Backend)** | Express Middleware | [View Docs](LAB/Exp04-Middleware/) | Request logger, token auth guard, centralized error pipeline |
| **Exp 05 (JS)** | JS Arrays, Objects & Functions | [Open Webpage](LAB/exp05-js-arrays-objects-functions/) ([Docs](LAB/exp05-js-arrays-objects-functions/README.md)) | Array/object methods, closures, Student Data Management Utility |
| **Exp 05 (Backend)** | EJS Templating Engine | [View Docs](LAB/Exp05-EJS-Templating/) | Server-side rendering, dynamic views, form submissions |
| **Exp 07 & 08 (JS)** | ES6, DOM Manipulation & Events | [Open Webpage](LAB/exp07-08-es6-dom-events/) ([To-Do App](LAB/exp07-08-es6-dom-events/todo/)) | ES6 classes/modules, `async`/`await`, DOM updates, event delegation |
| **Exp 07 & 08 (API)** | RESTful API and JWT Auth | [View Docs](LAB/Exp07-REST-API-and-Auth/) | Complete CRUD API, `bcryptjs` hashing, JSON Web Tokens |
| **Exp 09–11 (AJAX)** | AJAX, XML, JSON, jQuery & Node API | [Open Webpage](LAB/Experiment09_11/) ([Docs](LAB/Experiment09_11/README.md)) | `Fetch API`, `DOMParser` XML, `jQuery $.ajax`, `/api/students` & `/api/courses` |
| **Exp 09–11 (Sec)** | Security, Rate Limiting & Docker | [View Docs](LAB/Exp09-11-Security-RateLimit-Deploy/) | Helmet headers, CORS policies, rate limiting, Docker Compose |
| **Exp 12** | Node.js, Express and EJS | [View Docs](LAB/NodeJS-Express-EJS/) | Route parameters, query strings, POST body parsing, 404 handling |
| **Exp 13A** | MongoDB Authentication | [View Docs](LAB/MongoDB-Auth/) | Mongoose models, session-based auth, password projection |
| **Exp 14** | PostgreSQL Relational Database | [View Docs](LAB/PostgreSQL/) | Schema constraints, SQL CRUD, `GROUP BY` aggregations, indexing |
| **Exp 15 (Django)** | Django To-Do Application | [View Docs](LAB/django_todo_app/) | Django MVT, `Task` model CRUD, static files, modular template partials |
| **Exp 15 (Socket.IO)** | Real-time Chat with Socket.IO | [View Docs](LAB/Exp15-Realtime-Chat-SocketIO/) | WebSockets, event broadcasting, live client presence |

Open the full [Laboratory Experiments Index](LAB/) for setup steps, directory trees, and test commands.

---

### 2. [Theory Unit Codes and Assignments (`Theory/`)](Theory/)

Includes seven unit-wise backend implementations spanning Units 1 through 5 along with both course assignments:

- **Unit 1:** [HTTP, Cookies, Sessions and REST API](Theory/Unit1-Sessions-Cookies-API/demo.html) ([Docs](Theory/Unit1-Sessions-Cookies-API/))
- **Unit 2:** [SQL Schema, 3NF Normalization and Indexing](Theory/Unit2-SQL-Schema-Optimization/demo.html) ([Docs](Theory/Unit2-SQL-Schema-Optimization/))
- **Unit 2:** [REST API Versioning and RBAC](Theory/Unit2-REST-Versioning-RBAC/demo.html) ([Docs](Theory/Unit2-REST-Versioning-RBAC/))
- **Unit 3:** [Third-Party API Integration and TTL Caching](Theory/Unit3-Caching-ThirdParty-API/demo.html) ([Docs](Theory/Unit3-Caching-ThirdParty-API/))
- **Unit 4:** [Docker, CI/CD Pipeline and Health Monitoring](Theory/Unit4-Docker-CICD-Monitoring/demo.html) ([Docs](Theory/Unit4-Docker-CICD-Monitoring/))
- **Unit 5:** [Microservices Service Discovery and Async Events](Theory/Unit5-Microservices-Discovery/demo.html) ([Docs](Theory/Unit5-Microservices-Discovery/))
- **Unit 5:** [Serverless FaaS and Performance Profiling](Theory/Unit5-Serverless-Profiling/demo.html) ([Docs](Theory/Unit5-Serverless-Profiling/))
- **Assignment 1:** [Persistent Notes App Report](Theory/assignment01-notes-app/README.md) and [Live Notes App](Theory/assignment01-notes-app/)
- **Assignment 2:** [PostgreSQL JSONB Report](Theory/590016871assignment2.m/590016871assignment2.md) and [SQL & MongoDB Script Viewer](Theory/590016871assignment2.m/viewer.html)

Open the [Theory Coursework Index](Theory/) for full details across all units and assignments.

---

### 3. [Content Management System (`LAB/EXP1/`)](LAB/EXP1/)

A server-side rendered Content Management System (**MyCMS**) built with **Node.js**, **Express 5**, **MongoDB**, and **EJS** templates connected to a local MongoDB instance (`cms_lab` database, `posts` collection).

- `GET /`: Lists stored entries sorted by `createdAt` descending.
- `GET /new` and `POST /posts`: Form interface and persistence for titled entries with author metadata.
- `GET /posts/:id`: Detailed view querying documents via BSON `ObjectId` with `404` fallback.
- `GET /posts/:id/edit` and `POST /posts/:id/edit`: Edit and update existing entries.
- `POST /posts/:id/delete`: Delete an entry from the database.

Open the [CMS Project Page](LAB/EXP1/) for route tables, directory layout, and setup steps.

---

### 4. [Assignments (`ASSIGNMENTS/`)](ASSIGNMENTS/)

- **Assignment 1 (`ASSIGNMENTS/Assignment1/`):** [Persistent Notes App Report](ASSIGNMENTS/Assignment1/README.md) and [Live Notes App](ASSIGNMENTS/Assignment1/) (`5/5` tests passing)
- **Assignment 2 (`ASSIGNMENTS/Assignment2/`):** [PostgreSQL JSONB Report](ASSIGNMENTS/Assignment2/590016871assignment2.md) and [SQL & MongoDB Script Viewer](ASSIGNMENTS/Assignment2/viewer.html)

---

### 5. [PBL TASK (`PBL/DockerAPI/`)](PBL/)

**PBL Assignment – DockerAPI (Containerized FastAPI Service)**

A containerized Student Management API built with FastAPI, tested automatically with `pytest`, and deployed through a GitHub Actions CI/CD pipeline to Docker Hub.

- **Repository:** [avnishb545-sketch/backend – PBL/DockerAPI](https://github.com/avnishb545-sketch/backend/tree/main/PBL/DockerAPI)
- **Docker Hub Image:** `avnishb545/student-api`
- **Live Hosted URL:** [Student Management API](https://avnishb545-sketch.github.io/backend/PBL/)

### What Was Implemented

- **FastAPI Application ([`main.py`](PBL/DockerAPI/main.py)):** Stateless Student Management API with `/`, `/health`, and full CRUD routes under `/students`, plus structured request logging middleware.
- **Automated Route Testing ([`automationTesting.py`](PBL/DockerAPI/automationTesting.py)):** Verifies all endpoints and `404` responses using FastAPI `TestClient` and `pytest`.
- **Containerization ([`Dockerfile`](PBL/DockerAPI/Dockerfile) & [`docker-compose.yml`](PBL/DockerAPI/docker-compose.yml)):** Packages the service on `python:3.12-slim` with a `/health` check and single-command orchestration.
- **CI/CD Pipeline ([`.github/workflows/ci.yml`](https://github.com/avnishb545-sketch/backend/blob/main/.github/workflows/ci.yml) & [`ActionsYaml.yaml`](https://github.com/avnishb545-sketch/backend/blob/main/PBL/DockerAPI/.github/workflows/ActionsYaml.yaml)):** Runs `pytest automationTesting.py`, Django tests, and Node.js test suites on push and pull requests to `main`, then builds the Docker image.
- **Screenshots & Diagrams ([`PBL/`](PBL/)):** Architecture pipeline diagram, endpoint matrix, and verified `pytest` output preview.

---

## Technologies Used

- **Frontend:** HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript (ES6+), jQuery
- **Backend:** Node.js, Express.js, Python, FastAPI, Django, Socket.IO
- **Templating:** EJS, Django Templates
- **Databases:** MongoDB, PostgreSQL, SQLite
- **Auth & Security:** Sessions, Cookies, JWT, bcrypt, RBAC, Helmet, CORS, Rate Limiting
- **DevOps:** Docker, Docker Compose, GitHub Actions
