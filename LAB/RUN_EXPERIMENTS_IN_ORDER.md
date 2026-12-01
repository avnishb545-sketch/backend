# Run the Experiments in Order (VS Code)

Follow this list from Experiment 01 onward. Do not start every experiment with Live Server: Live Server only serves static browser files. Backend exercises need their own process, database, or container.

## Before starting

1. Open the repository root folder in VS Code.
2. Install the **Live Server** extension.
3. Install Node.js/npm for Node exercises and Python for Django.
4. Open **Terminal → New Terminal** for command-based experiments.

## Sequential run order

| Order | Experiment | Open/run this | How it runs | What to expect |
|---|---|---|---|---|
| 01 | HTML5 | `LAB/ExpHTML5/index.html` | Right-click → **Open with Live Server** | HTML elements, forms, media, Canvas/SVG examples display in the browser. |
| 02 | CSS fundamentals | `LAB/CSS/index.html` | Live Server | CSS selectors, styling, layout, animations and visual examples display. |
| 03 | Responsive design | `LAB/ExpResponsive/index.html` | Live Server; resize the browser or use device emulation | Layout adapts to viewport sizes and responsive navigation/layout examples work. |
| 04 | Bootstrap and Tailwind | `LAB/exp04-bootstrap-tailwind/index.html` | Live Server; use the page links to open Bootstrap and Tailwind examples | Compare the two framework implementations. Internet may be needed for CDN assets. |
| 05 | JavaScript arrays, objects and functions | `LAB/exp05-js-arrays-objects-functions/index.html` | Live Server for the interactive UI; terminal for scripts/tests | Interactive data utility works; the CLI scripts print examples and tests pass. |
| 06 | Avnish extra: Express middleware / EJS demos | Open the relevant docs under `LAB/` | Use each module's README and its `npm` server command; not Live Server | Backend routes and middleware require Node.js. These are additions, not replacements for Prashu's sequence. |
| 07–08 | ES6, DOM and events | `LAB/exp07-08-es6-dom-events/index.html` | Live Server; open the To-Do link for the app | Interactive DOM/event demonstrations and To-Do app run in the browser. |
| 07–08 extra | JWT REST API | `LAB/Exp07-REST-API-and-Auth/` | Start the Node server using that folder's README | API/auth routes run locally; Live Server alone cannot run the API. |
| 09–11 | AJAX, XML, JSON and jQuery | `LAB/Experiment09_11/index.html` | Live Server for local data-file exercises | Load JSON/XML, filter/search records and view request status. Do not open as `file://`. |
| 09–11 API extra | Node HTTP API | In terminal: `cd LAB/Experiment09_11` then `node server.js` | Node.js server at `http://localhost:3000` | Static page plus `/api/students` and `/api/courses` endpoints. Open the page from that server to test API mode. |
| 12 | Node.js, Express and EJS | In terminal: `cd LAB/NodeJS-Express-EJS`, `npm install`, `npm start` | Express server at `http://localhost:3000` | Try `/`, `/?q=route`, `/users/avnish`, and submit a note. Live Server is not the backend. |
| 13A | MongoDB authentication | Start MongoDB, then `cd LAB/MongoDB-Auth`, `npm install`, `npm start` | Express/Mongoose server (documented port 4000) | Registration/login and protected session routes work when MongoDB is available/configured. |
| 14 | PostgreSQL relational database (Avnish extra) | Run the SQL script in `LAB/PostgreSQL/` using PostgreSQL/`psql`, following its README | PostgreSQL database | Tables, constraints, seed data and queries execute in PostgreSQL; this is not a browser page. |
| 15 | Django To-Do | In terminal from `LAB/django_todo_app`: create/activate a virtualenv, install `requirements.txt`, run `python manage.py migrate`, then `python manage.py runserver` | Django server at `http://127.0.0.1:8000/` | Task CRUD works in the browser; `python manage.py test` runs tests. Do not use Live Server for Django. |
| 15 bonus | Socket.IO chat | In terminal: `cd LAB/Exp15-Realtime-Chat-SocketIO`, `npm install`, `npm start` | Socket.IO server at `http://localhost:3015` | Open two browser tabs, join both, send a message and observe presence updates. |
| Additional | CMS | In terminal: `cd LAB/cms-lab`, `npm install`, `npm start` (or use its Docker Compose instructions) | Node/Express plus configured MongoDB | Create/list/view/update/delete posts. Not runnable by Live Server or GitHub Pages alone. |

## Run browser-only assignments

- Assignment 1: open `ASSIGNMENTS/Assignment1/index.html` with Live Server. Test with `node ASSIGNMENTS/Assignment1/tests.js` from the repository root.
- Assignment 2: open `ASSIGNMENTS/Assignment2/viewer.html` with Live Server; SQL and MongoDB scripts require their respective database tools.

## Start a Live Server page

For each static item above, open the listed HTML file in VS Code and right-click **Open with Live Server**. The browser serves that selected file and its local assets; it does not automatically start Node, Django, MongoDB, PostgreSQL, Socket.IO, or Docker.

## GitHub Pages limitation

GitHub Pages and Live Server serve static pages. Backend projects must run locally or on a separate backend host. Use the README in each project folder for its specific environment variables, database setup, Docker instructions, and ports.
