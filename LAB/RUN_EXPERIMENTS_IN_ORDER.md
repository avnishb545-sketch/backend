# Run the Experiments in Order (VS Code)

Follow this list from Experiment 01 onward. Do **not** run backend server experiments with Live Server: Live Server only serves static HTML/CSS/JS files. Node.js, Express, MongoDB, PostgreSQL, Socket.IO, and Django projects require the **VS Code Terminal**.

## Before starting

1. Open the repository root folder (`backend`) in VS Code.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Install **Node.js 18+** for JavaScript/Express/MongoDB/Socket.IO exercises and **Python 3.10+** for Django.
4. Open **Terminal → New Terminal** (`Ctrl+` `) for terminal-based experiments.

## Sequential run order (13 Lab Modules)

| Order | Experiment | Open / Run This | Run Label | What to Expect |
|---|---|---|---|---|
| 01 | HTML5 Elements | `LAB/ExpHTML5/index.html` | **RUN ON: VS CODE LIVE SERVER** | Semantic layout, validated forms, Canvas bar chart, inline SVG, and `<dialog>` display in browser. |
| 02 | CSS Types & Selectors | `LAB/CSS/index.html` | **RUN ON: VS CODE LIVE SERVER** | Specificity cascade, Box Model visualizer, Flexbox, Grid, animations, and theme toggle work. |
| 03 | Responsive Web Design | `LAB/ExpResponsive/index.html` | **RUN ON: VS CODE LIVE SERVER** | Layout adapts across 480px/768px/1024px breakpoints; resize browser or use DevTools mobile mode. |
| 04 | Bootstrap vs Tailwind CSS | `LAB/exp04-bootstrap-tailwind/index.html` | **RUN ON: VS CODE LIVE SERVER** | Launcher opens Bootstrap 5.3 and Tailwind CSS versions of NovaGrid Studio (needs internet for CDNs). |
| 05 | JS Arrays, Objects & Functions | `LAB/exp05-js-arrays-objects-functions/index.html` + `node tests.js` | **RUN ON: VS CODE LIVE SERVER + TERMINAL** | Browser shows interactive Data Utility; terminal prints `All 8 tests passed!`. |
| 07–08 | ES6 Modules, DOM & Events | `LAB/exp07-08-es6-dom-events/index.html` (+ `todo/index.html`) | **RUN ON: VS CODE LIVE SERVER** | ES6 `import/export` modules, DOM stage, event delegation, and To-Do app run over HTTP (`http://127.0.0.1:5500/`). Do not open as `file://`. |
| 09–11 | AJAX, XML, JSON, jQuery & Node API | `LAB/Experiment09_11/index.html` (or `node server.js` on port 3000) | **RUN ON: VS CODE LIVE SERVER + TERMINAL** | Live Server loads `students.json`, `students.xml`, `courses.json`. Start `node server.js` in terminal for `/api/students` & `/api/courses`. |
| 12 | Node.js, Express & EJS | `cd LAB/NodeJS-Express-EJS && npm install && npm start` | **RUN ON: VS CODE TERMINAL** | Server runs at `http://localhost:3000` (`/`, `/?q=`, `/users/avnish`, `/text`, `/html`, `/json`, `/status`, `/user/42`, `/search?name=Avnish&age=20`). |
| 13A | MongoDB Authentication | Start MongoDB (`27017`), then `cd LAB/MongoDB-Auth && npm install && npm start` | **RUN ON: VS CODE TERMINAL** | Auth API runs at `http://localhost:4000` (`/auth/register`, `/auth/login`, `/dashboard`, `/auth/logout`). |
| 14 | PostgreSQL Relational DB *(Extra)* | `psql -U postgres -d postgres -f LAB/PostgreSQL/exp14_postgresql.sql` | **RUN ON: VS CODE TERMINAL** | Creates `branches` & `students` tables, index, and runs `GROUP BY` & `CASE` queries in PostgreSQL. |
| 15 | Django To-Do App (MVT + Docker) | `cd LAB/django_todo_app`, activate venv, `pip install -r requirements.txt`, `python manage.py migrate`, `python manage.py runserver` | **RUN ON: VS CODE TERMINAL** | Runs at `http://127.0.0.1:8000/` with Add, Edit, Toggle, Delete CRUD (`python manage.py test` runs 4 tests). |
| 15+ | Real-time Chat (Socket.IO) | `cd LAB/Exp15-Realtime-Chat-SocketIO && npm install && npm start` | **RUN ON: VS CODE TERMINAL** | Runs at `http://localhost:3015`. Open two browser tabs to test live chat & online presence. |
| CMS | MyCMS Mini Project | `cd LAB/cms-lab && npm install && npm start` (or `docker compose up --build`) | **RUN ON: VS CODE TERMINAL** | Runs at `http://localhost:3000` (uses MongoDB or automatic `data/posts.json` fallback) for full blog CRUD. |

## Assignments (Run via Live Server + Optional Terminal Tests)

- **Assignment 1:** Right-click `ASSIGNMENTS/Assignment1/index.html` → **Open with Live Server**. Run tests via `node ASSIGNMENTS/Assignment1/tests.js` (5/5 tests pass).
- **Assignment 2:** Right-click `ASSIGNMENTS/Assignment2/viewer.html` → **Open with Live Server**. Run `product_catalog.sql` in `psql` or `mongo_comparison.js` in `mongosh`.

## GitHub Pages Limitation

GitHub Pages (`https://avnishb545-sketch.github.io/backend/`) and Live Server only host static HTML, CSS, and client-side JavaScript. Backend servers (Experiments 12, 13A, 14, 15 Django, 15+ Socket.IO, CMS Lab) must be executed locally in VS Code Terminal (or Docker).
