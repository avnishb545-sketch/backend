# Website Comparison and Run Guide

## Scope

This site retains its existing structure and has **not** removed or replaced any experiment or additional feature.

### Common work represented on both sites

| Topic | Avnish location | Prashu location | Final choice |
|---|---|---|---|
| HTML5 | `LAB/ExpHTML5/` | `Lab/Experiment1/` | Keep Avnish implementation; it includes the common HTML5 material and additional Canvas, SVG, forms, media, and documentation features. |
| CSS fundamentals | `LAB/CSS/` | `Lab/Experiment-2/` | Keep Avnish implementation; retain its selectors, Flexbox, Grid, animations, and visualizers. |
| Responsive design | `LAB/ExpResponsive/` | `Lab/Experiment-3/` | Keep Avnish implementation; it already covers the common responsive tasks and retains additional fluid typography and accessibility features. |
| Bootstrap / Tailwind | `LAB/exp04-bootstrap-tailwind/` | `Lab/Experiment-4/` | Keep Avnish implementation; it has both framework implementations plus a launcher and comparison documentation. |
| JavaScript arrays, objects and functions | `LAB/exp05-js-arrays-objects-functions/` | `Lab/Experiment-5/` | Keep Avnish implementation because it contains the common topics and an improved interactive app and test suite. |
| JavaScript / ES6 DOM and events | `LAB/exp07-08-es6-dom-events/` | `Lab/Experiment07_08/` | Keep Avnish implementation and To-Do app. |
| AJAX, XML, JSON and jQuery | `LAB/Experiment09_11/` | `Lab/Experiment-9_10_11/` | Keep Avnish implementation. Use an HTTP server, not direct `file://`, for all AJAX/Fetch requests. |
| Node.js and Express | `LAB/NodeJS-Express-EJS/` | `Lab/Experiment12/` | Keep Avnish implementation and routing documentation. |
| MongoDB / Mongoose | `LAB/MongoDB-Auth/` | `Lab/Experiment13/` | Keep Avnish implementation because it contains authentication, password hashing, and session work in addition to database setup. |
| Django To-Do | `LAB/django_todo_app/` | `Lab/Experiment-15/` | Keep Avnish implementation and Docker presentation retained as an additional/related implementation. |
| Blog CMS | `LAB/cms-lab/` | `Lab/cms-lab/` | Keep Avnish implementation; preserve Docker and full CRUD features. |
| Assignment 1 To-Do / Notes | `ASSIGNMENTS/Assignment1/` | `Theory/Assignment01_ToDoApp/` | Keep Avnish implementation; it is the improved notes application with browser storage and tests. |
| Assignment 2 PostgreSQL JSONB | `ASSIGNMENTS/Assignment2/` | `Theory/Assignment02_PostgreSQL_JSONB/` | Keep Avnish implementation and interactive SQL/MongoDB viewer. |
| Socket.IO chat | `LAB/Exp15-Realtime-Chat-SocketIO/` | `Theory/SocketIO-Chat/` | Keep Avnish implementation. |
| Docker / CI/CD / PBL | `PBL/` and `Theory/Unit4-Docker-CICD-Monitoring/` | `Theory/Unit3/FastAPI-Docker-CICD/` | Keep Avnish implementation; its Docker API, tests, Docker Compose, and CI/CD pipeline are additional work. |

## Work intentionally preserved

The following are additional or more complete than Prashu's listed website and were not removed or downgraded:

- PostgreSQL experiment and Assignment 2 SQL/MongoDB comparison
- Security/rate-limit/Docker work
- 7 theory unit demonstrations
- REST API versioning and RBAC demonstrations
- third-party API caching demonstrations
- microservices, serverless, profiling, and CI/CD implementations
- Django tests and the Docker/PBL FastAPI project
- all Assignment 1 test and backup features
- the complete filtering/search UI in the LAB portal

## How to run

### Static browser experiments

Requirements: a modern browser and VS Code with the Live Server extension (recommended), or Python 3.

From the repository root:

```bash
python -m http.server 5500
```

Open:

- `http://localhost:5500/`
- `http://localhost:5500/LAB/`
- `http://localhost:5500/LAB/Experiment09_11/`
- `http://localhost:5500/ASSIGNMENTS/Assignment1/`

Live Server also works with the same folder opened in VS Code: right-click `index.html`, choose **Open with Live Server**, and open the displayed local URL.

Expected output: pages render locally, navigation links work, and browser state or demonstrations update without opening the files as `file://` pages.

### Experiment 5 JavaScript CLI tests

Requirements: Node.js 18 or newer.

```bash
cd LAB/exp05-js-arrays-objects-functions
node js/01_arrays.js
node js/02_objects.js
node js/03_functions.js
node js/dataManager.js
node tests.js
```

Expected output: array/object/function examples are printed and `All tests passed` is shown by the test suite.

### Assignment 1 tests

Requirements: Node.js 18 or newer.

```bash
cd ASSIGNMENTS/Assignment1
node tests.js
```

Expected output: 5 passing tests, including validation, corrupted JSON handling, updates, ordering/filtering, and JSON import validation.

### Node.js and Express experiments

Requirements: Node.js 18+, npm, and a free local port.

```bash
cd LAB/NodeJS-Express-EJS
npm install
npm start
```

Open `http://localhost:3000` unless the folder's README specifies another port.

### MongoDB authentication

Requirements: Node.js 18+, npm, MongoDB local or MongoDB Atlas, and an environment variable for the database connection.

```bash
cd LAB/MongoDB-Auth
npm install
npm start
```

Expected output: server listens on its documented port and registration/login/dashboard routes work when MongoDB is connected.

### CMS lab

Requirements: Node.js 18+, npm, and MongoDB, Docker, or Docker Compose.

Local MongoDB:

```bash
cd LAB/cms-lab
npm install
node app.js
```

Docker:

```bash
cd LAB/cms-lab
docker compose up --build
```

Expected output: CMS opens locally, posts can be created/listed/edited/deleted, and Docker volume state is retained.

### Django To-Do

Requirements: Python 3.10+, pip, and a virtual environment.

```bash
cd LAB/django_todo_app
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`.

Expected output: tasks can be created, viewed, edited, completed/reopened, and deleted.

Run tests:

```bash
python manage.py test
```

### Socket.IO chat

Requirements: Node.js 18+, npm, and two or more browser tabs.

```bash
cd LAB/Exp15-Realtime-Chat-SocketIO
npm install
npm start
```

Open the URL printed by the server in two browser tabs. Enter a name, join, send messages, and confirm that both clients receive broadcasts and presence updates.

### PostgreSQL

Requirements: PostgreSQL 14+ and `psql`.

```bash
cd LAB/PostgreSQL
psql -U postgres -d postgres -f exp14_postgresql.sql
```

Expected output: branch/student tables, constraints, seed data, indexes, and verification queries execute successfully.

### Docker PBL / FastAPI

Requirements: Python 3.12, Docker Desktop, and pytest.

```bash
cd PBL/DockerAPI
python -m pytest automationTesting.py -v
```

Docker:

```bash
cd PBL/DockerAPI
docker compose up --build
```

Open `http://localhost:8000/health` or `http://localhost:8000/docs`. Expected output: healthy status, Swagger UI, and CRUD responses for `/students`.

## Verification

After making changes or deploying to GitHub Pages:

1. Open the live root URL and confirm the portal loads.
2. Open `LAB/`, `ASSIGNMENTS/`, `Theory/`, and `PBL/` indexes.
3. Open every common experiment and confirm its static page or README loads.
4. Test AJAX/Fetch only through HTTP/Live Server.
5. Run Node.js tests and Django tests from their directories.
6. Check browser console and terminal output for errors.
7. Push changes to `main`; GitHub Pages will publish the repository automatically.
