---
layout: default
title: LAB Final Report — Avnish Bhatt
---

# 📋 LAB Final Report — Backend Development (CSFS3008P)

<table>
<tr><td><strong>Student Name</strong></td><td>Avnish Bhatt</td></tr>
<tr><td><strong>SAP ID</strong></td><td>590016871</td></tr>
<tr><td><strong>Course</strong></td><td>CSFS3008P — Backend Development</td></tr>
<tr><td><strong>University</strong></td><td>UPES, Dehradun — 2026</td></tr>
<tr><td><strong>GitHub</strong></td><td><a href="https://github.com/avnishb545-sketch/backend">avnishb545-sketch/backend</a></td></tr>
<tr><td><strong>Live Site</strong></td><td><a href="https://avnishb545-sketch.github.io/backend/">avnishb545-sketch.github.io/backend</a></td></tr>
<tr><td><strong>Live API</strong></td><td><a href="https://avnish-student-api.onrender.com">avnish-student-api.onrender.com</a></td></tr>
</table>

---

## 🧪 Experiment 01 — HTML5 Elements

**Folder:** `LAB/ExpHTML5/` &nbsp;|&nbsp; **CO:** CO2 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Demonstrate all major HTML5 semantic elements, rich form controls, `<canvas>` graphics, `<svg>` inline vector drawing, and native media embeds.

### Key Concepts
- Semantic tags: `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<section>`, `<footer>`
- Rich forms: `type=email`, `type=range`, `<datalist>`, `<progress>`, `required`, `pattern`
- Canvas 2D API: shapes, gradients, text
- Inline SVG: `<circle>`, `<rect>`, `<polygon>`, `<text>`
- Native media: `<video controls>`, `<audio>`, `poster` attribute

### Output Screenshot

![Exp01 Output](screenshots/exp01_output.jpg)

---

## 🎨 Experiment 02 — CSS Types and Selectors

**Folder:** `LAB/CSS/` &nbsp;|&nbsp; **CO:** CO2 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Master CSS selector specificity, the box model, Flexbox, CSS Grid, keyframe animations, and CSS custom properties.

### Key Concepts
- Specificity hierarchy: Inline `(1,0,0)` > `#id (0,1,0)` > `.class (0,0,1)` > element
- Box Model Visualizer: `margin`, `border`, `padding`, `content`
- Flexbox: `flex-direction`, `justify-content`, `align-items`, `flex-wrap`
- CSS Grid: `grid-template-columns`, `fr` units, `grid-column span`
- `@keyframes` animations: `fadeInUp`, `pulse`, `slideIn`
- CSS variables: `--primary`, `--bg`, `--text`, `--accent`

### Output Screenshot

![Exp02 Output](screenshots/exp02_output.jpg)

---

## 📱 Experiment 03 — Responsive Web Design

**Folder:** `LAB/ExpResponsive/` &nbsp;|&nbsp; **CO:** CO2 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Build a fully responsive, mobile-first layout using CSS media queries, `clamp()` fluid typography, and CSS Grid auto-fit tracks.

### Key Concepts
- Mobile-first: base styles for smallest viewport, then `@media (min-width: Npx)` enhance
- `clamp(1.6rem, 3.5vw, 2.6rem)` — fluid typography without media query jumps
- `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` — auto-reflow cards
- Breakpoints: 480px (Mobile) → 768px (Tablet) → 1024px (Desktop) → 1536px (Wide)
- Responsive Drawer nav with accessible ARIA toggle at ≤768px

### Output Screenshot

> **Avnish Bhatt · SAP ID: 590016871** — Viewport: 1536px (Wide Desktop)

![Exp03 Output](screenshots/exp03_output.jpg)

---

## ⚡ Experiment 04 — Bootstrap vs Tailwind CSS

**Folder:** `LAB/exp04-bootstrap-tailwind/` &nbsp;|&nbsp; **CO:** CO2 &nbsp;|&nbsp; **Bloom's Level:** Analyze

### Objective
Compare Bootstrap 5.3 (component-first) with Tailwind CSS (utility-first JIT) by building identical UIs with each framework.

### Key Concepts
- **Bootstrap 5.3:** `.container`, `.row`, `.col-md-6`, `.btn`, `.modal`, `.navbar`, `.carousel`
- **Tailwind CSS JIT:** `flex gap-4 p-6 rounded-xl shadow-lg hover:scale-105 transition`
- Responsive breakpoints: 1 col (`< 768px`) → 2 col (`≥ 768px`) → 3 col (`≥ 992px`)
- NovaGrid — Live breakpoint metrics dashboard

### Output Screenshot

![Exp04 Output](screenshots/exp04_output.jpg)

---

## 🔢 Experiment 05 — JS Arrays, Objects & Functions

**Folder:** `LAB/exp05-js-arrays-objects-functions/` &nbsp;|&nbsp; **CO:** CO2 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Demonstrate JavaScript's core data structures and functional programming patterns through an interactive lab runner.

### Key Concepts
- Arrays: `filter`, `map`, `reduce`, `find`, `some`, `every`, `sort`, `slice`, `splice`
- Objects: destructuring, spread `{...obj}`, computed property names, enhanced literals
- Functions: closures, arrow functions, default params, rest `...args`, IIFE
- Student Data Management Utility (PBL integration)

### Output Screenshot

![Exp05 Output](screenshots/exp05_output.jpg)

---

## 🧩 Experiment 07–08 — ES6 Modules, DOM Manipulation & Events

**Folder:** `LAB/exp07-08-es6-dom-events/` &nbsp;|&nbsp; **CO:** CO2 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Use ES6 module syntax (`import`/`export`) with class-based design, `async/await`, and advanced DOM event handling including delegation and custom events.

### Key Concepts
- **Part A — ES6:** `let/const`, arrow functions, template literals, destructuring, spread/rest, classes, `async/await`, enhanced object literals, ES modules
- **Part B — DOM:** `querySelector`, `createElement`, `classList`, `dataset`, `MutationObserver`
- **Part C — Events:** `addEventListener`, event delegation, `CustomEvent`, `stopPropagation`
- Practical To-Do App integrating all three parts

### Output Screenshot

![Exp07-08 Output](screenshots/exp07_08_output.jpg)

---

## 🌐 Experiment 09–11 — AJAX, XML, JSON, jQuery & Node API

**Folder:** `LAB/Experiment09_11/` &nbsp;|&nbsp; **CO:** CO3 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Retrieve and display data asynchronously using the Fetch API, jQuery `$.ajax`, XML with `DOMParser`, and a live Express Node.js backend without full-page reloads.

### Key Concepts
- **Fetch API:** `fetch().then().catch()`, `async/await`, JSON parsing
- **jQuery AJAX:** `$.ajax({ url, method, success, error })`
- **XML + DOMParser:** `parser.parseFromString()`, `getElementsByTagName()`
- **Node.js REST API:** Express routes `/api/students`, `/api/courses`, 404 handler
- Student Directory: search, filter by course, live data table

### Output Screenshot

![Exp09-11 Output](screenshots/exp09_10_11_output.png)

---

## 🛤️ Experiment 12 — Node.js, Express and EJS

**Folder:** `LAB/NodeJS-Express-EJS/` &nbsp;|&nbsp; **CO:** CO3 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Build a server-rendered Express application using EJS templating with route parameters, query strings, POST body parsing, and a custom 404 error page.

### Key Concepts
- Express Router: `app.get()`, `app.post()`, `router.param()`
- Route params: `/students/:id` → `req.params.id`
- Query strings: `/students?sort=name&limit=10` → `req.query`
- POST body: `express.json()` / `express.urlencoded()` middleware
- EJS: `<%= %>`, `<%- %>`, partials `<%- include('header') %>`
- Custom 404 middleware: `app.use((req, res) => res.status(404).render('404'))`

### Output Screenshot

> **Exp 12: Node.js, Express & EJS** — Student: Avnish Bhatt (590016871). Express Route Params, Query String Filtering, Add Note (POST).

![Exp12 Output](screenshots/exp12_output.png)

**Terminal — Server Running:**

![Exp12 Terminal](screenshots/exp12_terminal.png)

---

## 🔐 Experiment 13A — MongoDB Authentication

**Folder:** `LAB/MongoDB-Auth/` &nbsp;|&nbsp; **CO:** CO3 &nbsp;|&nbsp; **Bloom's Level:** Apply

### Objective
Implement full user authentication with MongoDB (via Mongoose), bcrypt password hashing, and Express session management.

### Key Concepts
- Mongoose schema: `User { name, email, password }` with `unique` email
- bcrypt: `bcrypt.hash(password, 10)` on register, `bcrypt.compare()` on login
- Express session: `req.session.userId` set on login, cleared on logout
- Auth guard middleware: redirect to `/login` if no session
- MongoDB user store with ObjectId — displayed in dashboard table

### Output Screenshot

![Exp13A Output](screenshots/exp13a_output.jpg)

---

## 🐘 Experiment 14 — PostgreSQL Relational Database

**Folder:** `LAB/PostgreSQL/` &nbsp;|&nbsp; **CO:** CO3 &nbsp;|&nbsp; **Bloom's Level:** Analyze

### Objective
Design a normalized relational schema in PostgreSQL with full DDL, constraints, B-tree indexing, complex `GROUP BY` aggregation, and `CASE` grade evaluation.

### Key Concepts
- DDL: `CREATE TABLE branches`, `CREATE TABLE students` with `SERIAL PRIMARY KEY`
- Constraints: `PRIMARY KEY`, `UNIQUE`, `FOREIGN KEY`, `CHECK (marks >= 0 AND marks <= 100)`
- Indexing: `CREATE INDEX idx_students_branch ON students(branch)` — B-tree
- Aggregation: `GROUP BY branch_code` with `COUNT(*)`, `AVG(marks)`
- `CASE` grade: `A` (≥90), `B` (≥75), `C` (≥60), `F` (<60)

### Output Screenshot

![Exp14 Output](screenshots/exp14_output.jpg)

---

## 🐍 Experiment 15 — Django To-Do Application

**Folder:** `LAB/django_todo_app/` &nbsp;|&nbsp; **CO:** CO4 &nbsp;|&nbsp; **Bloom's Level:** Create

### Objective
Build a full-stack Django MVT web application with a `Task` model, CRUD operations, template inheritance, static files pipeline, Django Admin, and 4/4 automated tests.

### Key Concepts
- Django MVT: `models.py` (Task), `views.py` (class-based + function views), `urls.py`
- `Task` model: `title (CharField)`, `completed (BooleanField)`, `created_at (DateTimeField)`
- Views: `task_list`, `add_task (POST /add/)`, `toggle_task`, `delete_task`
- Templates: `base.html` → `task_list.html` inheritance with `{% block content %}`
- Static files: `{% load static %}`, `STATICFILES_DIRS`
- Django Admin: `admin.site.register(Task)`
- Tests: 4/4 automated tests pass ✅

### Output Screenshot

![Exp15 Django Output](screenshots/exp15_django_output.jpg)

---

## ⚡ Experiment 15+ — Real-time Chat with Socket.IO

**Folder:** `LAB/Exp15-Realtime-Chat-SocketIO/` &nbsp;|&nbsp; **CO:** CO4 &nbsp;|&nbsp; **Bloom's Level:** Create

### Objective
Implement bidirectional real-time communication using Socket.IO with named rooms, broadcast events, and disconnect handling.

### Key Concepts
- Socket.IO server: `io.on('connection', socket => { ... })`
- Events: `connect`, `message`, `join-room`, `disconnect`
- Broadcast: `io.emit()` (all), `socket.to(room).emit()` (room only)
- Named rooms: `socket.join(roomName)`, private room messaging
- Client: `const socket = io()`, `socket.on()`, `socket.emit()`

### Output Screenshot

![Exp15 Socket.IO Output](screenshots/exp15_socketio_output.svg)

---

## 🗂️ CMS Lab — Content Management System

**Folder:** `LAB/cms-lab/` &nbsp;|&nbsp; **CO:** CO4 &nbsp;|&nbsp; **Bloom's Level:** Create

### Objective
Build and containerize a full Content Management System with Node.js, Express, EJS, MongoDB, and Docker Compose supporting complete blog post CRUD with authentication.

### Key Concepts
- Express REST routes: `GET /posts`, `POST /posts`, `PUT /posts/:id`, `DELETE /posts/:id`
- MongoDB via Mongoose: `Post { title, content, author, createdAt }`
- EJS templates: `base.html`, `post_list`, `post_form`, `post_detail`
- JWT authentication: `jsonwebtoken` for protected routes
- Docker: `python:3.12-slim` base, multi-stage build
- `docker-compose.yml`: MongoDB service + CMS service, health check
- Deployed: Author: Avnish, posts created 29/9/2026

### Output Screenshot

![CMS Lab Output](screenshots/cms_lab_output.png)

---

## 📊 Final Summary

| Metric | Value |
|--------|-------|
| **Total Experiments** | 13 |
| **Languages Used** | HTML5, CSS3, JavaScript (ES6+), Python, SQL |
| **Frameworks** | Express.js, Django 4.2, FastAPI, Socket.IO |
| **Databases** | MongoDB (Mongoose), PostgreSQL, SQLite |
| **DevOps Tools** | Docker, Docker Compose, GitHub Actions CI/CD |
| **Testing Tools** | pytest, FastAPI TestClient, Django TestCase |
| **Live Deployed API** | [avnish-student-api.onrender.com](https://avnish-student-api.onrender.com) |
| **GitHub Pages** | [avnishb545-sketch.github.io/backend](https://avnishb545-sketch.github.io/backend/) |

---

## 🛠️ Technologies Stack

```
Frontend:   HTML5 · CSS3 · Bootstrap 5.3 · Tailwind CSS · JavaScript ES6+
Backend:    Node.js · Express.js · Python · Django · FastAPI
Databases:  MongoDB (Mongoose) · PostgreSQL · SQLite
Realtime:   Socket.IO · WebSockets
Auth:       Sessions · JWT · bcrypt · RBAC
DevOps:     Docker · Docker Compose · GitHub Actions CI/CD
Testing:    pytest · FastAPI TestClient · Django TestCase
Hosting:    GitHub Pages · Render.com
```

---

*LAB Final Report — Backend Development CSFS3008P*
*Avnish Bhatt (SAP: 590016871) — UPES 2026*
