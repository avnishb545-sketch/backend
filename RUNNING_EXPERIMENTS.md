# Run Every Website Experiment

This repository is a GitHub Pages portfolio plus several Node.js, Python, Django, MongoDB, PostgreSQL, and Docker projects. Static HTML can be hosted by GitHub Pages; server and database projects must be run locally or on a hosting service.

## Recommended setup

- Git
- VS Code
- Live Server extension
- Node.js 18 or newer
- Python 3.10 or newer
- MongoDB or MongoDB Atlas
- PostgreSQL 14 or newer
- Docker Desktop

## Fast static-server start

```bash
cd backend
python -m http.server 5500
```

Open `http://localhost:5500/`.

For the same result in VS Code, open `index.html` and choose **Open with Live Server**.

## Common experiments

| Experiment | Run command or page |
|---|---|
| HTML5 | `LAB/ExpHTML5/index.html` |
| CSS | `LAB/CSS/index.html` |
| Responsive design | `LAB/ExpResponsive/index.html` |
| Bootstrap/Tailwind | `LAB/exp04-bootstrap-tailwind/index.html` |
| JavaScript arrays/objects/functions | `LAB/exp05-js-arrays-objects-functions/index.html` |
| ES6/DOM/To-Do | `LAB/exp07-08-es6-dom-events/index.html` |
| AJAX/XML/JSON/jQuery | Serve `LAB/Experiment09_11/` over HTTP |
| Node/Express/EJS | Run `LAB/NodeJS-Express-EJS/app.js` |
| MongoDB auth | Run `LAB/MongoDB-Auth/server.js` |
| PostgreSQL | Import `LAB/PostgreSQL/exp14_postgresql.sql` |
| Django To-Do | Run `LAB/django_todo_app/manage.py` |
| CMS | Run `LAB/cms-lab/app.js` or Docker Compose |
| Socket.IO | Run `LAB/Exp15-Realtime-Chat-SocketIO/server.js` |

## Test commands

```bash
node LAB/exp05-js-arrays-objects-functions/tests.js
node ASSIGNMENTS/Assignment1/tests.js
cd PBL/DockerAPI && python -m pytest automationTesting.py -v
cd LAB/django_todo_app && python manage.py test
```

GitHub Pages: push to `main` and wait for the Pages workflow. Live URL: `https://avnishb545-sketch.github.io/backend/`.
