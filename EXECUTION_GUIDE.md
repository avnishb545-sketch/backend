# Complete Execution Guide (VS Code, Live Server & Local Backends)

**Repository:** [https://github.com/avnishb545-sketch/backend](https://github.com/avnishb545-sketch/backend)  
**GitHub Pages (Static Portal Only):** [https://avnishb545-sketch.github.io/backend/](https://avnishb545-sketch.github.io/backend/)  
**Live Hosted FastAPI (Render):** [https://avnish-student-api.onrender.com](https://avnish-student-api.onrender.com)

> **Important Hosting Note:** GitHub Pages hosts **static HTML, CSS, client-side JavaScript, and documentation pages only**. It **cannot** execute Node.js servers, Django, FastAPI, MongoDB, PostgreSQL, or Docker containers. To run any backend, database, or Docker practical, clone/open this repository locally in **desktop VS Code** (`code .`) and run the exact commands below in the VS Code terminal.

---

## Opening in Desktop VS Code

```powershell
git clone https://github.com/avnishb545-sketch/backend.git
cd backend
code .
```

- **Static Experiments (Exp 01–08, Assignment 1):** Open the experiment's `index.html` in VS Code and click **Go Live** (VS Code *Live Server* extension) to serve at `http://127.0.0.1:5500/<path>/index.html`, or open via GitHub Pages.
- **Backend / Database / Docker Projects:** Do **not** use Live Server for server code. Open the **VS Code Integrated Terminal** (`Ctrl + ~`) and start the appropriate runtime (Node.js, Python/Django, FastAPI/Uvicorn, PostgreSQL `psql`, MongoDB `mongosh`, or Docker).

---

## 1. Laboratory Experiments (`LAB/`)

| Module | Source Link | Environment | Live Server URL (if applicable) | Local Execution URL | Exact Terminal Commands |
|---|---|---|---|---|---|
| **Exp 01** HTML5 Elements | [LAB/ExpHTML5](https://github.com/avnishb545-sketch/backend/tree/main/LAB/ExpHTML5) | Browser / Live Server | `http://127.0.0.1:5500/LAB/ExpHTML5/index.html` | N/A (Static HTML5) | Open `LAB/ExpHTML5/index.html` in Browser or VS Code Live Server |
| **Exp 02** CSS Types & Selectors | [LAB/CSS](https://github.com/avnishb545-sketch/backend/tree/main/LAB/CSS) | Browser / Live Server | `http://127.0.0.1:5500/LAB/CSS/index.html` | N/A (Static HTML/CSS) | Open `LAB/CSS/index.html` in Browser or VS Code Live Server |
| **Exp 03** Responsive Design | [LAB/ExpResponsive](https://github.com/avnishb545-sketch/backend/tree/main/LAB/ExpResponsive) | Browser / Live Server | `http://127.0.0.1:5500/LAB/ExpResponsive/index.html` | N/A (Static HTML/CSS/JS) | Open `LAB/ExpResponsive/index.html` in Browser or VS Code Live Server |
| **Exp 04** Bootstrap vs Tailwind | [LAB/exp04-bootstrap-tailwind](https://github.com/avnishb545-sketch/backend/tree/main/LAB/exp04-bootstrap-tailwind) | Browser / Live Server | `http://127.0.0.1:5500/LAB/exp04-bootstrap-tailwind/index.html` | N/A (Static + CDN) | Open `LAB/exp04-bootstrap-tailwind/index.html` in Browser or VS Code Live Server |
| **Exp 05** JS Arrays, Objects, Functions | [LAB/exp05-js-arrays-objects-functions](https://github.com/avnishb545-sketch/backend/tree/main/LAB/exp05-js-arrays-objects-functions) | Browser / Live Server + Node.js tests | `http://127.0.0.1:5500/LAB/exp05-js-arrays-objects-functions/index.html` | N/A (Client JS) | `node LAB/exp05-js-arrays-objects-functions/tests.js` |
| **Exp 07–08** ES6, DOM & To-Do | [LAB/exp07-08-es6-dom-events](https://github.com/avnishb545-sketch/backend/tree/main/LAB/exp07-08-es6-dom-events) | Browser / Live Server + Node.js tests | `http://127.0.0.1:5500/LAB/exp07-08-es6-dom-events/index.html` | N/A (ES6 Modules need HTTP/Live Server) | `node LAB/exp07-08-es6-dom-events/tests.js` (use Live Server for `import`/`export` in browser) |
| **Exp 09–11** AJAX, XML, JSON & Node API | [LAB/Experiment09_11](https://github.com/avnishb545-sketch/backend/tree/main/LAB/Experiment09_11) | Node.js HTTP Server (or Live Server for static JSON/XML) | `http://127.0.0.1:5500/LAB/Experiment09_11/index.html` | `http://localhost:3000/` | `node LAB/Experiment09_11/server.js` · Tests: `node LAB/Experiment09_11/tests.js` |
| **Exp 12** Node.js, Express & EJS | [LAB/NodeJS-Express-EJS](https://github.com/avnishb545-sketch/backend/tree/main/LAB/NodeJS-Express-EJS) | Node.js + Express + EJS (VS Code Terminal) | Not applicable (SSR backend) | `http://localhost:3000/` | `cd LAB/NodeJS-Express-EJS && npm install && npm start` |
| **Exp 13A** MongoDB Auth | [LAB/MongoDB-Auth](https://github.com/avnishb545-sketch/backend/tree/main/LAB/MongoDB-Auth) | Node.js + Express + MongoDB (`mongod` on `27017`) | Not applicable (API backend) | `http://localhost:4000/` | Start `mongod` on port `27017`, then `cd LAB/MongoDB-Auth && npm install && npm start` |
| **Exp 14** PostgreSQL Relational DB | [LAB/PostgreSQL](https://github.com/avnishb545-sketch/backend/tree/main/LAB/PostgreSQL) | PostgreSQL (`psql`) | Not applicable (SQL script) | Local PostgreSQL (`5432`) | `psql -U postgres -d postgres -f LAB/PostgreSQL/exp14_postgresql.sql` |
| **Exp 15** Dockerized Django To-Do | [LAB/django_todo_app](https://github.com/avnishb545-sketch/backend/tree/main/LAB/django_todo_app) | Python/Django OR Docker | Not applicable (Django MVT) | `http://127.0.0.1:8000/` (Django) · `http://localhost:8080/` (Docker) | Local: `cd LAB/django_todo_app && .\venv\Scripts\python.exe manage.py runserver` · Docker: `docker build -t django-todo:v1 . && docker run -d --name django-todo -p 8080:8000 -v "${PWD}/docker-data:/app/data" django-todo:v1` |
| **Exp 15+** Real-time Socket.IO Chat | [LAB/Exp15-Realtime-Chat-SocketIO](https://github.com/avnishb545-sketch/backend/tree/main/LAB/Exp15-Realtime-Chat-SocketIO) | Node.js + Express + Socket.IO | Not applicable (WebSocket server) | `http://localhost:3015/` | `cd LAB/Exp15-Realtime-Chat-SocketIO && npm install && npm start` |
| **CMS Lab** Simple Blog CMS | [LAB/cms-lab](https://github.com/avnishb545-sketch/backend/tree/main/LAB/cms-lab) | Node.js + Express + EJS + MongoDB/JSON or Docker | Not applicable (SSR backend) | `http://localhost:3000/` (Node) · `http://localhost:8080/` (Docker) | Local: `cd LAB/cms-lab && npm install && npm start` · Docker Compose: `docker compose up --build` |

---

## 2. Assignments (`ASSIGNMENTS/`)

| Assignment | Source Link | Environment | Live Server URL | Local Execution URL | Exact Terminal Commands |
|---|---|---|---|---|---|
| **Assignment 1** Persistent Notes | [ASSIGNMENTS/Assignment1](https://github.com/avnishb545-sketch/backend/tree/main/ASSIGNMENTS/Assignment1) | Browser / Live Server + Node.js tests | `http://127.0.0.1:5500/ASSIGNMENTS/Assignment1/index.html` | N/A (LocalStorage/SessionStorage) | Open `ASSIGNMENTS/Assignment1/index.html` in Browser/Live Server · Tests: `node ASSIGNMENTS/Assignment1/tests.js` |
| **Assignment 2** PostgreSQL JSONB vs MongoDB | [ASSIGNMENTS/Assignment2](https://github.com/avnishb545-sketch/backend/tree/main/ASSIGNMENTS/Assignment2) | PostgreSQL (`psql`) + MongoDB (`mongosh`) | `http://127.0.0.1:5500/ASSIGNMENTS/Assignment2/viewer.html` (Script viewer only) | Local DB ports (`5432` / `27017`) | `psql -U postgres -d assignment2_db -f ASSIGNMENTS/Assignment2/product_catalog.sql` · `mongosh product_db ASSIGNMENTS/Assignment2/mongo_comparison.js` |

---

## 3. PBL Project (`PBL/DockerAPI/`)

| Project | Source Link | Environment | Live Hosted URL | Local Execution URL | Exact Terminal Commands |
|---|---|---|---|---|---|
| **DockerAPI** FastAPI Student API | [PBL/DockerAPI](https://github.com/avnishb545-sketch/backend/tree/main/PBL/DockerAPI) | Python (`FastAPI` + `uvicorn` + `pytest`) or Docker | [https://avnish-student-api.onrender.com](https://avnish-student-api.onrender.com) | `http://127.0.0.1:8000/docs` (Uvicorn) · `http://localhost:10000/docs` (Docker) | `cd PBL/DockerAPI && pip install -r requirements.txt && python -m pytest automationTesting.py -v && uvicorn main:app --reload --port 8000` · Docker: `docker compose up --build` |

---

## 4. Theory Units (`Theory/`)

| Unit | Source Link | Environment | Local Execution URL | Exact Terminal Commands |
|---|---|---|---|---|
| **Unit 1** Sessions, Cookies & REST | [Theory/Unit1-Sessions-Cookies-API](https://github.com/avnishb545-sketch/backend/tree/main/Theory/Unit1-Sessions-Cookies-API) | Node.js HTTP Server | `http://localhost:3101/` | `node Theory/Unit1-Sessions-Cookies-API/server.js` |
| **Unit 2** SQL 3NF & Indexing | [Theory/Unit2-SQL-Schema-Optimization](https://github.com/avnishb545-sketch/backend/tree/main/Theory/Unit2-SQL-Schema-Optimization) | PostgreSQL (`psql`) | Local PostgreSQL (`5432`) | `psql -U postgres -d postgres -f Theory/Unit2-SQL-Schema-Optimization/schema_and_queries.sql` |
| **Unit 2** REST Versioning & RBAC | [Theory/Unit2-REST-Versioning-RBAC](https://github.com/avnishb545-sketch/backend/tree/main/Theory/Unit2-REST-Versioning-RBAC) | Node.js HTTP Server | `http://localhost:3102/` | `node Theory/Unit2-REST-Versioning-RBAC/server.js` |
| **Unit 3** Third-Party API & TTL Cache | [Theory/Unit3-Caching-ThirdParty-API](https://github.com/avnishb545-sketch/backend/tree/main/Theory/Unit3-Caching-ThirdParty-API) | Node.js HTTP Server | `http://localhost:3103/` | `node Theory/Unit3-Caching-ThirdParty-API/server.js` |
| **Unit 4** Docker, CI/CD & Monitoring | [Theory/Unit4-Docker-CICD-Monitoring](https://github.com/avnishb545-sketch/backend/tree/main/Theory/Unit4-Docker-CICD-Monitoring) | Node.js (`node:test`) / Docker | `http://localhost:3104/health` | `node --test Theory/Unit4-Docker-CICD-Monitoring/server.test.js` · `node Theory/Unit4-Docker-CICD-Monitoring/server.js` |
| **Unit 5** Microservices Discovery | [Theory/Unit5-Microservices-Discovery](https://github.com/avnishb545-sketch/backend/tree/main/Theory/Unit5-Microservices-Discovery) | Node.js HTTP Server | `http://localhost:3105/` | `node Theory/Unit5-Microservices-Discovery/server.js` |
| **Unit 5** Serverless & Profiling | [Theory/Unit5-Serverless-Profiling](https://github.com/avnishb545-sketch/backend/tree/main/Theory/Unit5-Serverless-Profiling) | Node.js CLI | N/A (CLI benchmark) | `node Theory/Unit5-Serverless-Profiling/lambda_and_profiler.js` |
