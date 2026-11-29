# Backend Development Laboratory Experiments

**Student:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Institution:** UPES, Dehradun  
**Course Reference:** [UPES SoCS Backend Development Lab Manual](https://upessocs.github.io/#d=/Lectures/Backend%20Development/Lab&f=list.txt)  
**Final Report:** [Backend Development — Final Laboratory Report](LAB_FINAL_REPORT.md)

---

## Experiment Index

| # | Experiment | Directory | How to Run | Core Concepts |
|---|---|---|---|---|
| **01** | [HTML5 Elements](#exp-01--html5-elements) | `ExpHTML5/` | Open `index.html` in browser | Semantic markup, forms, Canvas, SVG, native audio/video |
| **02** | [CSS Types and Selectors](#exp-02--css-types-and-selectors) | `CSS/` | Open `index.html` in browser | Inline, internal, external, `@import`, and print stylesheets |
| **03** | [Responsive Web Design](#exp-03--responsive-web-design) | `ExpResponsive/` | Open `index.html` in browser | Mobile-first breakpoints, fluid sizing, CSS Grid, nav toggle |
| **04** | [Bootstrap vs Tailwind CSS](#exp-04--bootstrap-vs-tailwind-css) | `exp04-bootstrap-tailwind/` | Open `index.html` in browser | Component-based vs utility-first CSS comparison |
| **05** | [JavaScript Fundamentals & Library](#exp-05--javascript-fundamentals--library) | `exp05-js-arrays-objects-functions/` | Open `index.html` in browser | Arrays, objects, functions, reusable JS utility library |
| **07 & 08** | [ES6 Modules & DOM Events](#exp-07--08--es6-modules--dom-events) | `exp07-08-es6-dom-events/` | Open `index.html` / `node es6-demo.mjs` | ES6 `import`/`export`, classes, DOM event listeners |
| **09–11** | [AJAX, XML, JSON & Node HTTP Server](#exp-0911--ajax-xml-json--node-http-server) | `Experiment09_11/` | `node server.js` | Fetch API, jQuery `$.ajax`, XML `DOMParser`, Node HTTP API |
| **12** | [Node.js, Express and EJS](#exp-12--nodejs-express-and-ejs) | `NodeJS-Express-EJS/` | `npm install && npm run dev` | Route parameters, query strings, static assets, custom 404 |
| **13A** | [MongoDB Authentication System](#exp-13a--mongodb-authentication-system) | `MongoDB-Auth/` | `npm install && npm run dev` | Mongoose schema models, session storage, protected dashboard |
| **14** | [PostgreSQL Relational Database](#exp-14--postgresql-relational-database) | `PostgreSQL/` | Execute script in `psql` | DDL constraints, SQL CRUD operations, aggregations, B-Tree indexes |
| **15** | [Django To-Do Application](#exp-15--django-to-do-application) | `django_todo_app/` | `python manage.py runserver` | Django MTV, SQLite ORM, partial templates, unit tests |
| **CMS** | [CMS Lab (Express, EJS, MongoDB & Docker)](#cms--content-management-system) | `cms-lab/` | `npm install && npm start` | Full blog CRUD (create, read, edit, delete), Docker persistence |
| **Bonus** | [Real-time Chat – Socket.IO](#bonus--real-time-chat--socketio) | `Exp15-Realtime-Chat-SocketIO/` | `npm install && node server.js` | WebSockets, event broadcasting, live client presence |

---

## Exp 01 – HTML5 Elements

**Overview:** A comprehensive demonstration of core HTML5 elements without third-party frameworks, showcasing semantic layout containers, form validation controls, native audio/video, Canvas 2D drawing, and SVG graphics.

### Files
- [`ExpHTML5/index.html`](ExpHTML5/index.html), [`ExpHTML5/README.md`](ExpHTML5/README.md)

### Output Preview
![Exp01 Output](screenshots/exp01_output.svg)

---

## Exp 02 – CSS Types and Selectors

**Overview:** Demonstrates all CSS inclusion methods (inline, internal, external, `@import`, and print stylesheets), selector specificity, Box Model mechanics, Flexbox, and CSS Grid.

### Files
- [`CSS/index.html`](CSS/index.html), [`CSS/styles.css`](CSS/styles.css), [`CSS/README.md`](CSS/README.md)

### Output Preview
![Exp02 Output](screenshots/exp02_output.svg)

---

## Exp 03 – Responsive Web Design

**Overview:** A standalone responsive landing page built with pure HTML5 and CSS3 using mobile-first breakpoints, fluid sizing, CSS Grid (`auto-fit`), and a responsive navigation menu.

### Files
- [`ExpResponsive/index.html`](ExpResponsive/index.html), [`ExpResponsive/README.md`](ExpResponsive/README.md)

### Output Preview
![Exp03 Output](screenshots/exp03_output.svg)

---

## Exp 04 – Bootstrap vs Tailwind CSS

**Overview:** Side-by-side comparison of component-based CSS (Bootstrap) and utility-first CSS (Tailwind CSS) across responsive grids, cards, forms, and navigation components.

### Files
- [`exp04-bootstrap-tailwind/index.html`](exp04-bootstrap-tailwind/index.html), [`bootstrap.html`](exp04-bootstrap-tailwind/bootstrap.html), [`tailwind.html`](exp04-bootstrap-tailwind/tailwind.html)

### Output Preview
![Exp04 Output](screenshots/exp04_output.svg)

---

## Exp 05 – JavaScript Fundamentals & Library

**Overview:** Explores JavaScript arrays, objects, functions, DOM interaction, and modular script organization with a reusable Student Data Management utility.

### Files
- [`exp05-js-arrays-objects-functions/index.html`](exp05-js-arrays-objects-functions/index.html), [`app.js`](exp05-js-arrays-objects-functions/app.js), [`README.md`](exp05-js-arrays-objects-functions/README.md)

### Output Preview
![Exp05 Output](screenshots/exp05_output.svg)

---

## Exp 07 & 08 – ES6 Modules & DOM Events

**Overview:** Demonstrates ES6 `import`/`export` modules, classes, arrow functions, array methods, and DOM event propagation through an interactive ES6 To-Do app and DOM events playground.

### Files
- [`exp07-08-es6-dom-events/index.html`](exp07-08-es6-dom-events/index.html), [`js/`](exp07-08-es6-dom-events/js/), [`todo/`](exp07-08-es6-dom-events/todo/)

### Output Preview
![Exp07-08 Output](screenshots/exp07_08_output.svg)

---

## Exp 09–11 – AJAX, XML, JSON & Node HTTP Server

**Overview:** Demonstrates asynchronous client-server communication using Fetch API, jQuery `$.ajax`, `DOMParser` for XML, JSON datasets, and a custom Node.js `http` server serving `/api/students` & `/api/courses`.

### Files
- [`Experiment09_11/server.js`](Experiment09_11/server.js), [`index.html`](Experiment09_11/index.html), [`students.json`](Experiment09_11/students.json), [`courses.json`](Experiment09_11/courses.json), [`students.xml`](Experiment09_11/students.xml)

### Output Preview
![Exp09-11 Output](screenshots/exp09_10_11_output.svg)

---

## Exp 12 – Node.js, Express and EJS

**Overview:** Foundation Express backend demonstrating route parameters, query strings, form payload parsing, static asset serving, custom 404 handling, and EJS template rendering.

### Files
- [`NodeJS-Express-EJS/app.js`](NodeJS-Express-EJS/app.js) | [`views/`](NodeJS-Express-EJS/views/) | [`README.md`](NodeJS-Express-EJS/README.md)

### How to Run
```bash
cd NodeJS-Express-EJS
npm install
npm run dev
```
Open **http://localhost:3000**.

### Output Preview
![Exp12 Output](screenshots/exp12_output.svg)

---

## Exp 13A – MongoDB Authentication System

**Overview:** Persistent user authentication service built on Express, Mongoose, and MongoDB featuring bcrypt password hashing, session management, protected dashboard access, and password field exclusions.

### Files
- [`MongoDB-Auth/server.js`](MongoDB-Auth/server.js) | [`MongoDB-Auth/package.json`](MongoDB-Auth/package.json)

### How to Run
```bash
cd MongoDB-Auth
npm install
npm run dev
```
Open **http://localhost:4000**.

### Output Preview
![Exp13A Output](screenshots/exp13a_output.svg)

---

## Exp 14 – PostgreSQL Relational Database

**Overview:** Relational database management using PostgreSQL covering DDL constraints, SQL CRUD operations, grouped aggregations, conditional `CASE` evaluation, and B-Tree indexing.

### Files
- [`PostgreSQL/exp14_postgresql.sql`](PostgreSQL/exp14_postgresql.sql)

### How to Run
```bash
psql -U postgres -d postgres -f PostgreSQL/exp14_postgresql.sql
```

### Output Preview
![Exp14 Output](screenshots/exp14_output.svg)

---

## Exp 15 – Django To-Do Application

**Overview:** Full-stack Django To-Do web application implementing MTV architecture, SQLite ORM persistence, reusable partial templates, task toggling/deletion, and automated Django unit tests.

### Files
- [`django_todo_app/manage.py`](django_todo_app/manage.py), [`todo/`](django_todo_app/todo/), [`todo_project/`](django_todo_app/todo_project/)

### How to Run
```bash
cd django_todo_app
python manage.py migrate
python manage.py runserver
python manage.py test
```

### Output Preview
![Exp15 Browser Output](screenshots/exp15_output.svg)
![Exp15 Terminal & Tests Output](screenshots/exp15_terminal_tests.svg)

---

## CMS – Content Management System

**Overview:** A full-CRUD blog Content Management System built with Node.js, Express, EJS templates, and MongoDB (with automatic JSON file persistence fallback and Docker containerization). Supports creating, listing, viewing, editing, and deleting posts.

### Files
- [`cms-lab/app.js`](cms-lab/app.js) | [`Dockerfile`](cms-lab/Dockerfile) | [`docker-compose.yml`](cms-lab/docker-compose.yml) | [`cms-lab/README.md`](cms-lab/README.md)

### How to Run
```bash
cd cms-lab
npm install && npm start
# Or with Docker:
docker compose up --build
```

### Output Preview
![CMS Home Posts](cms-lab/screenshots/01_cms_home_posts_list.png)
![CMS Create Post](cms-lab/screenshots/02_cms_create_new_post.png)
![CMS Post Details](cms-lab/screenshots/03_cms_post_detail_vscode.png)

---

## Bonus – Real-time Chat – Socket.IO

**Overview:** Real-time multi-user chat application using Node.js and Socket.IO demonstrating WebSocket event broadcasting and live client presence tracking.

### Files
- [`Exp15-Realtime-Chat-SocketIO/server.js`](Exp15-Realtime-Chat-SocketIO/server.js), [`public/`](Exp15-Realtime-Chat-SocketIO/public/), [`README.md`](Exp15-Realtime-Chat-SocketIO/README.md)

### How to Run
```bash
cd Exp15-Realtime-Chat-SocketIO
npm install
node server.js
```
Open **http://localhost:3000**.
