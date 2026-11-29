# Backend Development Laboratory Experiments

**Student:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Course:** Backend Development Laboratory (`CSFS3008P`) | UPES, Dehradun  
**Navigation:** [Course Home](../) | [Theory Coursework](../Theory/) | [PBL Task](../PBL/DockerAPI/)

---

## Experiment Index

| # | Experiment | Directory | Webpage / Docs | How to Run | Core Concepts |
|---|---|---|---|---|---|
| **01** | [HTML5 Elements](#exp-01--all-html5-elements) | `ExpHTML5/` | [Open Webpage](ExpHTML5/) · [Docs](ExpHTML5/README.md) | Open `index.html` in browser | Semantic markup, forms, Canvas, SVG, native dialog & media |
| **02** | [CSS Types and Selectors](#exp-02--cascading-style-sheets) | `CSS/` | [Open Webpage](CSS/) · [Docs](CSS/README.md) | Open `index.html` in browser | Specificity order, Flexbox, Grid, keyframe animations, variables |
| **03** | [Responsive Web Design](#exp-03--responsive-web-page) | `ExpResponsive/` | [Open Webpage](ExpResponsive/) · [Docs](ExpResponsive/README.md) | Open `index.html` in browser | Media queries, `clamp()` fluid scaling, responsive mobile drawer |
| **04 (UI)** | [Bootstrap & Tailwind CSS](#exp-04-ui--responsive-web-pages-with-bootstrap-and-tailwind-css) | `exp04-bootstrap-tailwind/` | [Open Webpage](exp04-bootstrap-tailwind/) · [Docs](exp04-bootstrap-tailwind/README.md) | Open `index.html` in browser | Component-first vs utility-first CSS, breakpoints |
| **04 (BE)** | [Express Middleware](#exp-04-be--express-middleware) | `Exp04-Middleware/` | [View Docs](Exp04-Middleware/) | `npm install && node app.js` | Request logging, custom auth guards, body parsing, error handler |
| **05 (JS)** | [JS Arrays, Objects & Functions](#exp-05-js--javascript-arrays-objects-and-functions) | `exp05-js-arrays-objects-functions/` | [Open Webpage](exp05-js-arrays-objects-functions/) · [Docs](exp05-js-arrays-objects-functions/README.md) | Open `index.html` or `node tests.js` | Array methods, destructuring, closures, Student Data Manager |
| **05 (BE)** | [EJS Templating Engine](#exp-05-be--ejs-templating-engine) | `Exp05-EJS-Templating/` | [View Docs](Exp05-EJS-Templating/) | `npm install && npm run dev` | Server-side rendering, loops, conditionals, form processing |
| **07 & 08 (JS)** | [ES6, DOM Manipulation & Events](#exp-07--08-js--es6-dom-manipulation-and-event-handling) | `exp07-08-es6-dom-events/` | [Open Webpage](exp07-08-es6-dom-events/) · [To-Do App](exp07-08-es6-dom-events/todo/) | Live Server or `node tests.js` | ES6 classes/modules, `async`/`await`, DOM updates, delegation |
| **07 & 08 (API)** | [RESTful API & JWT Auth](#exp-07--08-api--restful-api-and-jwt-authentication) | `Exp07-REST-API-and-Auth/` | [View Docs](Exp07-REST-API-and-Auth/) | `npm install && npm run dev` | Books CRUD, `bcryptjs` hashing, JWT Bearer tokens |
| **09–11 (AJAX)** | [AJAX, XML, JSON, jQuery & Node API](#exp-09-10--11-ajax--ajax-xml-json-jquery--nodejs-api-integration) | `Experiment09_11/` | [Open Webpage](Experiment09_11/) · [Docs](Experiment09_11/README.md) | `node server.js` or Live Server | `fetch`, `DOMParser` XML, `$.ajax`, `/api/students` & `/api/courses` |
| **09–11 (Sec)** | [Security, Rate Limiting & Docker](#exp-09-10--11-sec--security-rate-limiting-and-deployment) | `Exp09-11-Security-RateLimit-Deploy/` | [View Docs](Exp09-11-Security-RateLimit-Deploy/) | `npm install && npm run dev` | Helmet headers, CORS allowlists, `express-rate-limit`, Docker |
| **12** | [Node.js, Express and EJS](#exp-12--nodejs-express-and-ejs) | `NodeJS-Express-EJS/` | [View Docs](NodeJS-Express-EJS/) | `npm install && npm run dev` | Route params, query strings, static asset serving, custom 404 |
| **13A** | [MongoDB Authentication System](#exp-13a--mongodb-and-express-authentication) | `MongoDB-Auth/` | [View Docs](MongoDB-Auth/) | `npm install && npm run dev` | Mongoose models, session storage, protected `/dashboard` |
| **14** | [PostgreSQL Relational Database](#exp-14--postgresql-relational-database) | `PostgreSQL/` | [View Docs](PostgreSQL/) | Execute script in `psql` | DDL constraints, SQL CRUD, aggregations, B-tree indexes |
| **15 (Django)** | [Django To-Do Application](#exp-15-django--django-to-do-application) | `django_todo_app/` | [View Docs](django_todo_app/) | `python manage.py runserver` | Django MVT, `Task` model CRUD, static files, modular partials |
| **15 (Socket)** | [Real-time Chat with Socket.IO](#exp-15-socket--real-time-chat-with-socketio) | `Exp15-Realtime-Chat-SocketIO/` | [View Docs](Exp15-Realtime-Chat-SocketIO/) | `npm install && npm run dev` | WebSocket bidirectional events, broadcast, live user tracking |
| **CMS** | [Content Management System](#cms--content-management-system-nodejs-express-mongodb--ejs) | `EXP1/` | [View Docs](EXP1/) | `npm install && node app.js` | Express 5 routing, EJS SSR, MongoDB CRUD (`cms_lab`) |

---

## Exp 01 – All HTML5 Elements

**Course Outcome:** CO2 – Create and build web pages and applications  
**Overview:** Comprehensive demonstration of semantic landmarks (`header`, `nav`, `main`, `article`, `aside`, `footer`), HTML5 form inputs (`date`, `datetime-local`, `color`, `range`, `datalist`), Canvas 2D drawing, SVG graphics, and native `<dialog>`, `<details>`, `<template>` tags.  
- [Open Interactive Webpage](ExpHTML5/) | [Documentation](ExpHTML5/README.md)

---

## Exp 02 – Cascading Style Sheets

**Course Outcome:** CO2 – Create and build web pages and applications  
**Overview:** Explores CSS cascading precedence (`Inline > ID > Class > Element`), Box Model visualization, 1D Flexbox vs 2D CSS Grid layouts, transitions, keyframe animations, and `:root` theme switching.  
- [Open Interactive Webpage](CSS/) | [Stylesheet](CSS/styles.css) | [Documentation](CSS/README.md)

---

## Exp 03 – Responsive Web Page

**Course Outcome:** CO2 – Create and build web pages and applications  
**Overview:** Mobile-first responsive landing page built with CSS media queries (`480px`, `768px`, `1024px`), fluid `clamp()` typography, `repeat(auto-fit, minmax(260px, 1fr))` Grid cards, and an accessible mobile drawer toggle.  
- [Open Interactive Webpage](ExpResponsive/) | [Documentation](ExpResponsive/README.md)

---

## Exp 04 (UI) – Responsive Web Pages with Bootstrap and Tailwind CSS

**Overview:** Builds the **NovaGrid Studio** landing page in both **Bootstrap 5.3** and **Tailwind CSS** to compare component-first vs utility-first workflows and breakpoints.  
- [Launcher & Class Mapping (`exp04-bootstrap-tailwind/`)](exp04-bootstrap-tailwind/) · [Bootstrap Version](exp04-bootstrap-tailwind/bootstrap.html) · [Tailwind Version](exp04-bootstrap-tailwind/tailwind.html) · [Docs](exp04-bootstrap-tailwind/README.md)

---

## Exp 04 (BE) – Express Middleware

**Overview:** Implements Express.js request logging, JSON/URL-encoded body parsing, custom `x-auth-token` route authentication guards, and a 4-parameter error handler `(err, req, res, next)` on port `3004`.  
- [Documentation](Exp04-Middleware/) · [`app.js`](Exp04-Middleware/app.js)

---

## Exp 05 (JS) – JavaScript Arrays, Objects, and Functions

**Course Outcome:** CO2 – Create and build web pages and applications  
**Overview:** Interactive web application and modular Node.js scripts covering array methods, object destructuring/optional chaining, closures, and a validated Student Data Management Utility (`createDataManager`).  
- [Open Interactive Web App](exp05-js-arrays-objects-functions/) · [Docs](exp05-js-arrays-objects-functions/README.md) · Run `node tests.js`

---

## Exp 05 (BE) – EJS Templating Engine

**Overview:** Dynamic server-side rendering (SSR) using Express and EJS views (`index.ejs`, `students.ejs`, `student-detail.ejs`, `form.ejs`, `404.ejs`) on port `3005`.  
- [Documentation](Exp05-EJS-Templating/) · [`app.js`](Exp05-EJS-Templating/app.js)

---

## Exp 07 & 08 (JS) – ES6, DOM Manipulation, and Event Handling

**Overview:** Interactive Lab Hub demonstrating ES6 classes/modules, `async`/`await`, DOM manipulation, event delegation, and a standalone ES6 To-Do List app.  
- [Open Lab Hub](exp07-08-es6-dom-events/) · [Open ES6 To-Do App](exp07-08-es6-dom-events/todo/) · [Docs](exp07-08-es6-dom-events/README.md)

---

## Exp 07 & 08 (API) – RESTful API and JWT Authentication

**Overview:** Books catalog REST API (`/api/books`, `/api/books/:id`) paired with `bcryptjs` password hashing and JWT Bearer token authentication (`/auth/login`, `/auth/me`) on port `3007`.  
- [Documentation & Route Table](Exp07-REST-API-and-Auth/) · [`server.js`](Exp07-REST-API-and-Auth/server.js)

---

## Exp 09, 10 & 11 (AJAX) – AJAX, XML, JSON, jQuery & Node.js API Integration

**Overview:** Interactive Student & Course Directory built with `Fetch API`, `DOMParser` XML parsing, `jQuery $.ajax`, and a zero-dependency Node.js HTTP server exposing `/api/students` and `/api/courses`.  
- [Open Webpage](Experiment09_11/) · [Docs](Experiment09_11/README.md)

---

## Exp 09, 10 & 11 (Sec) – Security, Rate Limiting and Deployment

**Overview:** Production-hardened Express API using `dotenv`, `helmet`, `cors`, multi-tier `express-rate-limit`, `/health` probe, `Dockerfile`, and `docker-compose.yml` on port `3009`.  
- [Documentation](Exp09-11-Security-RateLimit-Deploy/) · [`server.js`](Exp09-11-Security-RateLimit-Deploy/server.js)

---

## Exp 12 – Node.js, Express and EJS

**Overview:** Foundation Express + EJS application covering route parameters (`/users/:username`), query string filtering (`?q=`), `POST` body parsing, static assets, and custom `404` pages on port `3000`.  
- [Documentation](NodeJS-Express-EJS/) · [`app.js`](NodeJS-Express-EJS/app.js)

---

## Exp 13A – MongoDB and Express Authentication

**Overview:** Persistent authentication service using Express, Mongoose, 10-round `bcryptjs` pre-save hashing, `express-session`, password projection exclusion (`select: false`), and `/dashboard` protection on port `4000`.  
- [Documentation](MongoDB-Auth/) · [`server.js`](MongoDB-Auth/server.js)

---

## Exp 14 – PostgreSQL Relational Database

**Overview:** PostgreSQL schema with `PRIMARY KEY`, `UNIQUE`, `FOREIGN KEY`, and `CHECK` constraints, B-tree indexing, `GROUP BY` aggregations, and `CASE` grade expressions.  
- [Documentation](PostgreSQL/) · [`exp14_postgresql.sql`](PostgreSQL/exp14_postgresql.sql)

---

## Exp 15 (Django) – Django To-Do Application

**Overview:** Full-stack Django To-Do web application using SQLite, modular templates, static CSS/JS/logo assets, Django Admin integration, and full task CRUD.  
- [Full Project Documentation](django_todo_app/) · [`todo/models.py`](django_todo_app/todo/models.py)

---

## Exp 15 (Socket) – Real-time Chat with Socket.IO

**Overview:** Full-duplex WebSocket chat server built with Express and Socket.IO supporting live online user tracking, join/leave presence notifications, and broadcast chat on port `3015`.  
- [Documentation](Exp15-Realtime-Chat-SocketIO/) · [`server.js`](Exp15-Realtime-Chat-SocketIO/server.js)

---

## CMS – Content Management System (Node.js, Express, MongoDB & EJS)

**Overview:** Server-side rendered **MyCMS** built with Express 5, the official `mongodb` Node.js driver, and EJS templates connected to `mongodb://127.0.0.1:27017` (`cms_lab` database).  
- [Full Project Documentation](EXP1/) · [`app.js`](EXP1/app.js)
