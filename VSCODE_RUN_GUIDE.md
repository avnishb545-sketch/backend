# Running the Common Experiments in VS Code

These instructions ensure that the experiments shared with Prashu's portfolio run locally and predictably. Avnish's existing folder structure and additional features remain unchanged.

## Recommended VS Code setup

1. Open the repository as a VS Code folder.
2. Install the recommended **Live Server** extension.
3. Install **Python**, **Node.js**, and the optional **MongoDB/PostgreSQL/Docker** tools needed by the selected experiment.
4. Open **Terminal → Run Task** to use the provided tasks.

## Static experiments: Live Server

Use Live Server for HTML-only and browser-JavaScript work:

| Experiment | File to open |
|---|---|
| Experiment 1 / HTML5 | `LAB/ExpHTML5/index.html` |
| Experiment 2 / CSS | `LAB/CSS/index.html` |
| Experiment 3 / Responsive design | `LAB/ExpResponsive/index.html` |
| Experiment 4 / Bootstrap and Tailwind | `LAB/exp04-bootstrap-tailwind/index.html` |
| Experiment 5 / JavaScript | `LAB/exp05-js-arrays-objects-functions/index.html` |
| Experiments 7–8 / ES6, DOM and events | `LAB/exp07-08-es6-dom-events/index.html` |
| ES6 To-Do app | `LAB/exp07-08-es6-dom-events/todo/index.html` |
| Experiments 9–11 / AJAX, JSON, XML and jQuery | `LAB/Experiment09_11/index.html` |
| Assignment 1 / Notes and browser storage | `ASSIGNMENTS/Assignment1/index.html` |
| Assignment 2 / JSONB viewer | `ASSIGNMENTS/Assignment2/viewer.html` |

Right-click the selected `index.html` and choose **Open with Live Server**. The page normally opens at `http://127.0.0.1:5500/`. Do not open AJAX or Fetch pages directly through `file://`; a local HTTP server is required.

## AJAX, JSON, XML and Node API

Live Server/static mode:

1. Open `LAB/Experiment09_11/index.html`.
2. Start Live Server.
3. Use **Load JSON (Fetch)**, **Load JSON (jQuery)**, **Load XML**, and course loading controls.

Zero-dependency Node API mode:

```powershell
cd LAB/Experiment09_11
node server.js
```

Open `http://localhost:3000`. Its API endpoints are:

- `GET /api/students`
- `GET /api/courses`

## Experiment 12: Express and EJS

```powershell
cd LAB/NodeJS-Express-EJS
npm install
npm start
```

Open `http://localhost:3000`. Test route parameters at `/users/avnish`, query filtering at `/?q=route`, and POST a note through the form.

## Experiment 13: MongoDB and Mongoose authentication

```powershell
cd LAB/MongoDB-Auth
npm install
npm start
```

Configure the database connection required by `server.js`, start MongoDB or Atlas, then open the URL printed in the terminal.

## CMS

```powershell
cd LAB/cms-lab
npm install
npm start
```

Or:

```powershell
cd LAB/cms-lab
docker compose up --build
```

Create, list, view, edit, and delete posts. The CMS must use Node.js/MongoDB or Docker; GitHub Pages cannot execute it directly.

## Django To-Do

```powershell
cd LAB/django_todo_app
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install django
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. Test add, complete/reopen, edit, delete, and `/admin/` after creating a superuser.

## Socket.IO chat

```powershell
cd LAB/Exp15-Realtime-Chat-SocketIO
npm install
npm start
```

Open `http://localhost:3015` in two browser tabs. Join from both tabs and send messages. Presence, join, chat, and disconnect events should appear in both tabs.

## Test commands

```powershell
node LAB/exp05-js-arrays-objects-functions/tests.js
node LAB/exp07-08-es6-dom-events/tests.js
node LAB/Experiment09_11/tests.js
node ASSIGNMENTS/Assignment1/tests.js
python LAB/django_todo_app/manage.py test
```

## VS Code tasks

Open **Terminal → Run Task** and choose a task for Live Server/Python HTTP, AJAX, Express, MongoDB, CMS, Django, Socket.IO, or tests.

## GitHub Pages

Push `main` to publish static HTML pages at:

`https://avnishb545-sketch.github.io/backend/`

Express, MongoDB, PostgreSQL, Django, Docker, FastAPI, and Socket.IO require local execution or a separate hosted backend. They cannot run as ordinary GitHub Pages JavaScript.
