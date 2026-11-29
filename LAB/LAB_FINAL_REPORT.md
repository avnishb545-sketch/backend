# Backend Development — Final Laboratory Report

**Student Name:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Course:** Backend Development (B.Tech CSE — 5th Semester)  
**Institution:** University of Petroleum and Energy Studies (UPES), Dehradun  
**Repository:** [avnishb545-sketch/backend](https://github.com/avnishb545-sketch/backend)  
**Live Portal:** [https://avnishb545-sketch.github.io/backend/](https://avnishb545-sketch.github.io/backend/)  
**Course Manual Reference:** [UPES SoCS Backend Development Lab](https://upessocs.github.io/#d=/Lectures/Backend%20Development/Lab&f=list.txt)

---

## Executive Summary

This report consolidates all laboratory coursework completed for the **Backend Development** course—progressing from foundational HTML5, CSS3, responsive design, CSS frameworks, and modern JavaScript (ES6+, DOM, AJAX/XML/JSON) to server-side Node.js/Express/EJS, MongoDB authentication, PostgreSQL relational querying, Django MTV web applications, a containerized full-CRUD Content Management System (CMS), and a real-time Socket.IO chat application.

---

## Master Experiment Index

| # | Experiment / Exam | Directory | Tech Stack | Status |
|---|---|---|---|---|
| **Exp 01** | HTML5 Elements Showcase | [`ExpHTML5/`](ExpHTML5/) | HTML5, CSS3, Canvas, SVG | Completed |
| **Exp 02** | CSS Types and Selectors | [`CSS/`](CSS/) | Inline, Internal, External, `@import`, Print CSS | Completed |
| **Exp 03** | Responsive Web Design | [`ExpResponsive/`](ExpResponsive/) | HTML5, Flexbox, CSS Grid, Media Queries | Completed |
| **Exp 04** | Bootstrap vs Tailwind CSS | [`exp04-bootstrap-tailwind/`](exp04-bootstrap-tailwind/) | Bootstrap 5.3, Tailwind CSS | Completed |
| **Exp 05** | JavaScript Fundamentals & Library | [`exp05-js-arrays-objects-functions/`](exp05-js-arrays-objects-functions/) | Vanilla JS (Arrays, Objects, Functions) | Completed |
| **Exp 07 & 08** | ES6 Modules & DOM Events | [`exp07-08-es6-dom-events/`](exp07-08-es6-dom-events/) | ES6 (`import`/`export`, Classes), DOM Events | Completed |
| **Exp 09–11** | AJAX, XML, JSON & Node HTTP Server | [`Experiment09_11/`](Experiment09_11/) | Fetch API, jQuery `$.ajax`, XML `DOMParser`, Node `http` | Completed |
| **Exp 12** | Node.js, Express and EJS | [`NodeJS-Express-EJS/`](NodeJS-Express-EJS/) | Node.js, Express, EJS, Nodemon | Completed |
| **Exp 13A** | MongoDB & Express Authentication | [`MongoDB-Auth/`](MongoDB-Auth/) | Express, Mongoose, `bcryptjs`, `express-session` | Completed |
| **Exp 14** | PostgreSQL Relational Database | [`PostgreSQL/`](PostgreSQL/) | PostgreSQL, SQL DDL/DML, B-Tree Indexes | Completed |
| **Exp 15** | Django To-Do Application | [`django_todo_app/`](django_todo_app/) | Python, Django, SQLite ORM, `TestCase` | Completed |
| **Mid & End Exam** | Blog CMS + Docker Volume Persistence | [`cms-lab/`](cms-lab/) | Node.js, Express, EJS, MongoDB / JSON, Docker | Completed |
| **Bonus** | Real-time Chat with Socket.IO | [`Exp15-Realtime-Chat-SocketIO/`](Exp15-Realtime-Chat-SocketIO/) | Node.js, Socket.IO, WebSockets, Event Broadcasting | Completed |

---

## Detailed Experiment Reports

### Experiment 01 — HTML5 Elements
- **Objective:** Build an interactive webpage demonstrating semantic HTML5 structure, form validation controls, native media, vector graphics, and Canvas 2D rendering without external frameworks.
- **Key Features:** Semantic containers (`header`, `nav`, `main`, `article`, `aside`, `footer`), HTML5 input types & validation, native `<audio>`/`<video>`, `<canvas>` drawing, `<svg>`, and `<dialog>`/`<details>`.
- **How to Run:** Open [`ExpHTML5/index.html`](ExpHTML5/index.html) in any modern browser.

---

### Experiment 02 — Cascading Style Sheets (CSS)
- **Objective:** Demonstrate all CSS inclusion mechanisms, selector specificity resolution, cascade precedence, and print media styling.
- **Key Features:** Side-by-side demonstration of inline styles, internal `<style>`, external CSS, `@import`, and `media="print"`, alongside specificity and Box Model examples.
- **How to Run:** Open [`CSS/index.html`](CSS/index.html) in a browser.

---

### Experiment 03 — Responsive Web Design
- **Objective:** Build a responsive webpage using pure HTML5 and CSS3 that adapts cleanly across mobile, tablet, and desktop screen widths.
- **Key Features:** Mobile-first media queries, responsive navigation, Flexbox feature cards, CSS Grid layouts, fluid typography, `:root` CSS custom properties.
- **How to Run:** Open [`ExpResponsive/index.html`](ExpResponsive/index.html) in a browser and resize the viewport.

---

### Experiment 04 — Bootstrap vs Tailwind CSS
- **Objective:** Build the same responsive layout using both Bootstrap (component-based) and Tailwind CSS (utility-first) and compare class verbosity, structure, and readability.
- **Key Features:** Bootstrap 5.3 component classes vs Tailwind utility classes, breakpoints, card layouts, navbar components.
- **How to Run:** Open [`exp04-bootstrap-tailwind/index.html`](exp04-bootstrap-tailwind/index.html) in a browser.

---

### Experiment 05 — JavaScript Arrays, Objects, Functions & Library Utility
- **Objective:** Practice core JavaScript data structures, functions, DOM updates, and build a reusable in-memory Student Data Management Utility.
- **Key Features:** Array/object methods, closures, higher-order functions, interactive DOM-based Student Data Manager.
- **How to Run:** Open [`exp05-js-arrays-objects-functions/index.html`](exp05-js-arrays-objects-functions/index.html) in a browser.

---

### Experiments 07 & 08 — ES6 Modules, DOM Manipulation & Event Handling
- **Objective:** Demonstrate modern ES6+ JavaScript features alongside DOM manipulation, event listeners, event delegation, and propagation control.
- **Key Features:** `let`/`const`, arrow functions, template literals, destructuring, ES6 `class`/`extends`, `import`/`export`, async/await, event delegation, bubbling, `stopPropagation()`.
- **How to Run:** Open [`exp07-08-es6-dom-events/index.html`](exp07-08-es6-dom-events/index.html) in a browser.

---

### Experiments 09, 10 & 11 — AJAX, XML, JSON, jQuery & Node.js HTTP Server
- **Objective:** Implement asynchronous client-server data loading using Fetch API, jQuery `$.ajax`, XML `DOMParser`, JSON datasets, and a custom Node.js `http` server.
- **Key Features:** Custom Node HTTP server serving `/api/students` and `/api/courses` endpoints; Fetch JSON, XML DOMParser, jQuery `$.ajax`, live search and filtering.
- **How to Run:** Run `node server.js` inside `Experiment09_11/` and open `http://localhost:3000`.

---

### Experiment 12 — Node.js, NPM, Express, Nodemon & EJS
- **Objective:** Build a server-side Express.js application supporting multiple response types, route/query parameters, form parsing, EJS templating, and error handling.
- **Key Features:** Middleware stack, route parameters, query strings, POST body parsing, EJS templates, custom 404/500 handlers.
- **How to Run:** Run `npm install && npm run dev` inside `NodeJS-Express-EJS/` and open `http://localhost:3000`.

---

### Experiment 13A — MongoDB, Mongoose & Express Authentication
- **Objective:** Implement persistent user registration, secure password hashing, session-based login, protected dashboard routing, and user management with MongoDB.
- **Key Features:** Mongoose `User` schema, `bcryptjs` password hashing (10 salt rounds), `express-session` (30-minute cookie), `requireAuth` guard protecting `/dashboard`.
- **How to Run:** Start `mongod`, run `npm install && npm run dev` inside `MongoDB-Auth/`, and open `http://localhost:4000`.

---

### Experiment 14 — PostgreSQL Relational Database
- **Objective:** Design and query a relational student database in PostgreSQL using constraints, CRUD operations, aggregations, conditional logic, and indexing.
- **Key Features:** Table with `GENERATED ALWAYS AS IDENTITY` PK, `UNIQUE NOT NULL` email, `CHECK` constraints, `GROUP BY` aggregations, `CASE` grade classification, B-Tree indexes verified with `EXPLAIN ANALYZE`.
- **How to Run:** Execute `psql -U postgres -d postgres -f PostgreSQL/exp14_postgresql.sql`.

---

### Experiment 15 — Django To-Do Application (MTV + Unit Tests)
- **Objective:** Build a full-stack To-Do web application in Python/Django using the Model-Template-View (MTV) pattern, SQLite ORM, modular partial templates, static assets, and automated unit tests.
- **Key Features:** `Task` model (title, completed, created_at) in SQLite; views for list/add/toggle/delete; reusable partial templates extending `base.html`; automated unit tests.
- **How to Run:** Run `python manage.py migrate`, `python manage.py runserver` (`http://127.0.0.1:8000`), and `python manage.py test`.

---

## Lab Examinations — Blog CMS & Containerization (`LAB/cms-lab/`)

### Mid-Term Exam & Final Exam
- **Objective:**
  - **Mid-Term Exam:** Design and implement a server-side rendered Blog CMS using Node.js, Express, EJS, and MongoDB.
  - **Final Exam:** Extend to full CRUD, containerize with Docker, expose on mapped port (`8080:3000`), and persist data via local volume mount (`docker-data/`).
- **Architecture & Persistence:** Connects to MongoDB when available; automatically falls back to persistent JSON storage at `DATA_DIR/posts.json` when MongoDB is absent.
- **How to Run with Docker:**
  ```bash
  cd LAB/cms-lab
  docker build -t cms-lab:v1 .
  docker run -d --name cms-lab -p 8080:3000 -v "${PWD}/docker-data:/app/data" cms-lab:v1
  ```
  Open **http://localhost:8080**.

---

## Bonus — Real-time Chat with Socket.IO

- **Objective:** Build a real-time multi-user chat application using Node.js and Socket.IO demonstrating WebSocket event broadcasting and live client presence tracking.
- **Key Features:** WebSocket connections, event broadcasting to all connected clients, live user presence tracking, message history.
- **How to Run:** Run `npm install && node server.js` inside `Exp15-Realtime-Chat-SocketIO/` and open `http://localhost:3000`.

---

## Conclusion

All laboratory modules (`Exp 01` through `Exp 15`, the Mid-Term/Final Examination `cms-lab`, and the bonus Socket.IO experiment) have been implemented, executed, and verified—covering frontend structure and styling, client-side JavaScript & asynchronous communication, server-side rendering and RESTful backends, relational and document databases, automated testing, Docker containerization with persistent volume storage, and real-time WebSocket communication.
