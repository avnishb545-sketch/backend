# Project Progress — Backend Development Academic Website

**Repository:** `https://github.com/avnishb545-sketch/backend`  
**Live Portal:** `https://avnishb545-sketch.github.io/backend/`  
**Reference Site:** `https://prashuchauhan2764.github.io/Backend/`  
**Student:** Avnish Bhatt (SAP ID: `590016871`)  
**Course:** CSFS3008P — Backend Development (UPES, 2026)

---

## Execution Phases Checklist

- [x] **Phase 1 — Audit:** Inspected entire repo (69 HTML/MD files), checked runtimes, inspected reference site, created checklist.
- [x] **Phase 2 — Experiments:** Fixed 5 dead cards in `LAB/index.html` & `_config.yml`, installed missing `node_modules` (`Exp15-Realtime-Chat-SocketIO`, `MongoDB-Auth`), tested `Exp 05` (`8/8`), `Exp 07–08` (`4/4`), `Exp 09–11` (`4/4`), `Exp 12` (live HTTP), and `Theory Units 1–5`.
- [x] **Phase 3 — Assignments:** Verified Assignment 1 (`5/5` tests + store/UI), audited Assignment 2 SQL/MongoDB scripts, added `psql`/`mongosh` commands to `ASSIGNMENTS/Assignment2/README.md`, added GitHub source links.
- [x] **Phase 4 — Projects:** Tested `LAB/cms-lab/` full CRUD live + added `LAB/cms-lab/index.html`; tested `LAB/Exp15-Realtime-Chat-SocketIO/` live + Socket.IO handshake; tested `PBL/DockerAPI/` `2/2` pytest + live `uvicorn` CRUD.
- [x] **Phase 5 — Docker & Exp 15:** Added `edit_task` CRUD + `DB_PATH`/`STATIC_ROOT`/`ALLOWED_HOSTS`/WhiteNoise support + `requirements.txt`, `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `docker-data/.gitkeep` to `LAB/django_todo_app/`; fixed broken `output.svg` image in `LAB/django_todo_app/index.html`; passed `4/4` Django tests and live CSRF HTTP CRUD + SQLite restart persistence test. (Docker daemon unavailable on host; documented as NOT TESTED.)
- [x] **Phase 6 — Links & Documentation:** Created `EXECUTION_GUIDE.md`; added desktop VS Code instructions, Live Server vs backend distinction, GitHub source links, and exact local URLs across `index.html`, `README.md`, `LAB/`, `ASSIGNMENTS/`, `Theory/`, and `PBL/`.
- [x] **Phase 7 — Final Testing:** Re-ran all automated test suites, verified 0 broken relative links across 75 HTML/MD files, and generated `TESTING_REPORT.md`.

---

## Pending External / Host-Dependent Items

1. **Git Commit & Push (Fixes GitHub Red Cross):** Commit and push synced local changes (including `.github/workflows/pages.yml` fix and `render.yaml` expansion) to `origin/main` after confirming repository/branch.
2. **Render Blueprint Sync:** Open Render Dashboard Blueprints to deploy the newly added `avnish-exp12-express-ejs`, `avnish-exp15-django-todo`, and `avnish-cms-lab` services (`avnish-student-api` is already live and returning `200 OK`).
3. **Docker Desktop Daemon:** Start Docker Desktop and run `docker build` / `docker run` / `docker compose up` for `LAB/django_todo_app/`, `LAB/cms-lab/`, `PBL/DockerAPI/`, and `Theory/Unit4-Docker-CICD-Monitoring/`.
4. **PostgreSQL & MongoDB Services:** Run `Exp 14`, `Assignment 2`, `Theory Unit 2 SQL`, and `Exp 13A` against live local `psql` and `mongod`/`mongosh` services when available.
