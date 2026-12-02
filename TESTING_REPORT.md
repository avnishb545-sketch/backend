# Final Testing Report — Backend Development Academic Website

**Repository:** [https://github.com/avnishb545-sketch/backend](https://github.com/avnishb545-sketch/backend)  
**Live Website (Static GitHub Pages):** [https://avnishb545-sketch.github.io/backend/](https://avnishb545-sketch.github.io/backend/)  
**Student:** Avnish Bhatt (SAP ID: `590016871`)  
**Course:** CSFS3008P — Backend Development (UPES, 2026)  
**Test Date:** 2026-12-02

---

## Overall Status Summary

| Component | Status | Notes |
|---|---|---|
| Every experiment individually | **PASS (with DB/Docker caveats below)** | All runnable Node.js, HTTP, JS, and Django experiments verified; `Exp 13A` (MongoDB) and `Exp 14` (PostgreSQL) live DB runs are **NOT TESTED** due to missing local `mongod`/`psql` services |
| Assignment 1 | **PASS** | `5/5` tests pass (`node ASSIGNMENTS/Assignment1/tests.js`); CRUD, validation, `localStorage`/`sessionStorage` verified |
| Assignment 2 | **NOT TESTED** | SQL/JSONB (`product_catalog.sql`) and `mongosh` (`mongo_comparison.js`) scripts & `viewer.html` verified; live DB execution **NOT TESTED** (`psql` and `mongosh` not installed locally) |
| CMS | **PASS** | `LAB/cms-lab/` full CRUD (`/`, `/posts/new`, `POST /posts`, `/posts/:id`, `/posts/:id/edit`, `POST /posts/:id/edit`, `POST /posts/:id/delete`, 400/404) verified live via JSON fallback store; MongoDB mode & Docker build **NOT TESTED** |
| Chat application | **PASS** | `LAB/Exp15-Realtime-Chat-SocketIO/` dependencies installed (`npm install`), HTTP UI (`/`), `/socket.io/socket.io.js`, and Engine.IO v4 handshake verified live |
| PBL | **PASS** | `PBL/DockerAPI/` `2/2` `pytest` tests pass and live `uvicorn` server verified (`/`, `/health`, `POST`, `GET`, `PUT`, `DELETE`, `404`) |
| Django projects | **PASS** | `LAB/django_todo_app/` `4/4` unit tests pass (`manage.py test todo`) + live CSRF-protected HTTP Add, Edit, Toggle, Delete, static CSS, and SQLite persistence across server restart verified |
| Docker projects | **NOT TESTED** | Dockerfiles & `docker-compose.yml` audited/created (`LAB/django_todo_app/`, `LAB/cms-lab/`, `PBL/DockerAPI/`, `Theory/Unit4-Docker-CICD-Monitoring/`), but live image builds/containers **NOT TESTED** because Docker Desktop daemon is not running on host |
| Experiment 15 | **PASS (Django/SQLite) / NOT TESTED (Docker)** | Django app starts, Add/Edit/Toggle/Delete CRUD works, static CSS works, SQLite `DB_PATH` persists across restarts; Docker image build/run **NOT TESTED** (Docker daemon off) |
| VS Code instructions and links | **PASS** | Desktop VS Code instructions, GitHub source links, exact commands, and [EXECUTION_GUIDE.md](EXECUTION_GUIDE.md) added across portals and project pages; 0 broken relative links across 75 HTML/MD files |
| Live Server links | **PASS** | Applicable static modules (`Exp 01–08`, `Assignment 1`) mapped to valid `http://127.0.0.1:5500/...` paths; non-static backends explicitly marked Not Applicable |
| GitHub Pages deployment | **NOT TESTED** | Local edits have not yet been committed/pushed to `origin/main` pending final review/confirmation |

---

## Individual Component & Experiment Verification

| Item | Path | Status | Verification Performed |
|---|---|---|---|
| **Exp 01** HTML5 Elements | `LAB/ExpHTML5/` | **PASS** | Audited HTML5 forms, Canvas 2D, SVG, `<dialog>`, `<template>` JS handlers; relative links valid |
| **Exp 02** CSS Types & Selectors | `LAB/CSS/` | **PASS** | Audited `index.html`, `styles.css`, dark theme toggle; relative links valid |
| **Exp 03** Responsive Design | `LAB/ExpResponsive/` | **PASS** | Audited responsive breakpoints (`480px`/`768px`/`1024px`), ARIA drawer JS, and navigation links |
| **Exp 04** Bootstrap vs Tailwind | `LAB/exp04-bootstrap-tailwind/` | **PASS** | Audited `index.html`, `bootstrap.html`, `tailwind.html` |
| **Exp 05** JS Arrays, Objects, Functions | `LAB/exp05-js-arrays-objects-functions/` | **PASS** | `node LAB/exp05-js-arrays-objects-functions/tests.js` — **8/8 passed** |
| **Exp 07 & 08** ES6, DOM & To-Do | `LAB/exp07-08-es6-dom-events/` | **PASS** | `node LAB/exp07-08-es6-dom-events/tests.js` — **4/4 passed** |
| **Exp 09–11** AJAX, XML, JSON & Node API | `LAB/Experiment09_11/` | **PASS** | `node LAB/Experiment09_11/tests.js` — **4/4 passed** (includes live HTTP server checks) |
| **Exp 12** Node.js, Express & EJS | `LAB/NodeJS-Express-EJS/` | **PASS** | Live HTTP probe verified `/`, `/?q=Query`, `/users/avnish`, `POST /notes`, `/text`, `/html`, `/json`, `/status`, `/user/:id`, `/search`, and `404` |
| **Exp 13A** MongoDB Auth | `LAB/MongoDB-Auth/` | **NOT TESTED** | Installed `node_modules` (93 packages); Express app & Mongoose 8 pre-save hook verified, **but live DB auth flow NOT TESTED** (`127.0.0.1:27017` MongoDB not running) |
| **Exp 14** PostgreSQL Relational DB | `LAB/PostgreSQL/` | **NOT TESTED** | SQL script `exp14_postgresql.sql` & portal page audited, **but live execution NOT TESTED** (`psql` not installed on host) |
| **Exp 15** Dockerized Django To-Do | `LAB/django_todo_app/` | **PASS (Django) / NOT TESTED (Docker)** | Added `edit_task` CRUD, `DB_PATH` support, `requirements.txt`, `Dockerfile`, `docker-compose.yml`; `4/4` Django tests pass + live HTTP Add/Edit/Toggle/Delete & SQLite restart persistence verified |
| **Exp 15+** Socket.IO Chat | `LAB/Exp15-Realtime-Chat-SocketIO/` | **PASS** | Installed `node_modules` (89 packages); live server verified `/`, `/socket.io/socket.io.js`, and Engine.IO v4 handshake |
| **CMS Lab** Simple CMS | `LAB/cms-lab/` | **PASS** | Created `LAB/cms-lab/index.html`; live HTTP CRUD verified against JSON fallback store (Create, Read, Edit, Delete, 400, 404) |
| **Assignment 1** Persistent Notes | `ASSIGNMENTS/Assignment1/` | **PASS** | `node ASSIGNMENTS/Assignment1/tests.js` — **5/5 passed** |
| **Assignment 2** PostgreSQL JSONB | `ASSIGNMENTS/Assignment2/` | **NOT TESTED** | Fixed broken report & navigation links; SQL/MongoDB scripts audited, **live DB execution NOT TESTED** (`psql`/`mongosh` unavailable) |
| **PBL** DockerAPI | `PBL/DockerAPI/` | **PASS** | `python -m pytest PBL/DockerAPI/automationTesting.py -v` — **2/2 passed**; live `uvicorn` `/`, `/health`, CRUD, `404` verified |
| **Theory Units 1–5** | `Theory/` | **PASS (Node) / NOT TESTED (SQL)** | Live HTTP tests passed for Units 1, 2 (REST), 3, 4 (`1/1` `node:test`), 5 (Microservices + CLI profiler); Unit 2 SQL **NOT TESTED** (`psql` unavailable) |

---

## Failures, Unavailable Environments & Reproduction Commands

### 1. Docker Projects (`Exp 15`, `CMS Lab`, `PBL DockerAPI`, `Theory Unit 4`) — NOT TESTED
- **What could not be verified:** Building Docker images and starting containers (`docker build`, `docker run`, `docker compose up`).
- **Why:** Docker CLI (`29.9.3`) is installed, but Docker Desktop daemon is not running (`open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified`).
- **What was changed:** Created `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `requirements.txt`, `docker-data/.gitkeep`, and `DB_PATH` SQLite volume support in `LAB/django_todo_app/`, and verified SQLite persistence across Django server restarts locally.
- **What remains:** Start Docker Desktop on Windows and run the reproduction commands below.
- **Exact commands to reproduce & test (Exp 15 Docker):**
```powershell
cd LAB\django_todo_app
docker build -t django-todo:v1 .
docker run -d --name django-todo -p 8080:8000 -v "${PWD}/docker-data:/app/data" django-todo:v1
# Open http://localhost:8080/, add/edit a task, then test persistence across container restart:
docker ps
docker logs django-todo
docker exec django-todo python manage.py check
docker stop django-todo
docker rm django-todo
docker run -d --name django-todo -p 8080:8000 -v "${PWD}/docker-data:/app/data" django-todo:v1
```

### 2. PostgreSQL (`Exp 14`, `Assignment 2`, `Theory Unit 2 SQL`) — NOT TESTED
- **What could not be verified:** Executing `.sql` scripts against a live PostgreSQL instance.
- **Why:** Neither `psql` nor a running PostgreSQL server is installed on this machine.
- **What was changed:** Audited SQL syntax (`GENERATED ALWAYS AS IDENTITY`, `JSONB`, `@>`, `?`, `->>`, `GIN`), updated `ASSIGNMENTS/Assignment2/README.md` with setup/execution commands, and fixed broken `590016871assignment2.html` links.
- **What remains:** Install/start PostgreSQL locally and run:
```powershell
createdb -U postgres assignment2_db
psql -U postgres -d assignment2_db -f ASSIGNMENTS/Assignment2/product_catalog.sql
psql -U postgres -d postgres -f LAB/PostgreSQL/exp14_postgresql.sql
psql -U postgres -d postgres -f Theory/Unit2-SQL-Schema-Optimization/schema_and_queries.sql
```

### 3. MongoDB (`Exp 13A`, `Assignment 2 mongosh`, `CMS Lab` Mongo Mode) — NOT TESTED
- **What could not be verified:** Live MongoDB database connections on `127.0.0.1:27017` and `mongosh` script execution.
- **Why:** `mongod` is not running on port `27017` and `mongosh` is not installed on `PATH`.
- **What was changed:** Installed `LAB/MongoDB-Auth` dependencies (`npm install`) and verified Express + Mongoose 8 schema/hook loading; tested `LAB/cms-lab` end-to-end via its JSON persistence fallback.
- **What remains:** Start `mongod` locally and run:
```powershell
cd LAB/MongoDB-Auth && npm start
# or
mongosh product_db ASSIGNMENTS/Assignment2/mongo_comparison.js
```

### 4. GitHub Actions Red Cross & Pages Deployment — Root Cause Found & Fixed Locally / Remote NOT TESTED Yet
- **Why commit `794f248` showed a red cross (`X`) on GitHub:**
  - `Backend Coursework CI` (`46708084900`) **PASSED** and `pages build and deployment` (`46708081735`) **PASSED** (GitHub Pages is set to deploy from branch `main`).
  - `.github/workflows/pages.yml` (`Deploy to GitHub Pages`, run `46708084966`) **FAILED** on step 5 (`Deploy to GitHub Pages`) because it ALSO triggered on `push: branches: [main]` and raced/conflicted with GitHub's built-in branch deployment.
- **What was changed:** Updated `.github/workflows/pages.yml` to `workflow_dispatch:` only so `push` to `main` runs `Backend Coursework CI` + `pages build and deployment` (respecting `.nojekyll`) without duplicate deployment conflicts.
- **What remains:** Commit and push local changes to `origin/main` (if desired) and verify the green checkmark and updated GitHub Pages site (`https://avnishb545-sketch.github.io/backend/`).

### 5. Render Live Server Blueprint (`render.yaml`)
- **Live verified service:** `https://avnish-student-api.onrender.com/health` returned `HTTP/1.1 200 OK` (`{"status":"healthy","students_count":1}`).
- **Added Blueprint services:** Expanded `render.yaml` to include `avnish-exp12-express-ejs`, `avnish-exp15-django-todo`, and `avnish-cms-lab` alongside `avnish-student-api` (these 3 new services are configured in `render.yaml` and require syncing/deploying in Render Dashboard).
