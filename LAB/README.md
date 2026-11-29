# Backend Development Laboratory Experiments

**Student:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Course:** Backend Development Laboratory (`CSFS3008P`) | UPES, Dehradun  
**Navigation:** [Course Home](../) | [Theory Coursework](../Theory/)

---

## Experiment Index

| # | Experiment | Directory | Webpage / Docs | How to Run | Core Concepts |
|---|---|---|---|---|---|
| **01 (CMS)** | [Content Management System (Node, Express & MongoDB)](#exp-01--content-management-system-nodejs-express-mongodb--ejs) | `EXP1/` | [View Docs](EXP1/) | `npm install && node app.js` | Express 5 routing, EJS SSR, MongoDB CRUD (`cms_lab`), `ObjectId` lookup |
| **04** | [Responsive Web Pages (Bootstrap & Tailwind CSS)](#exp-04--responsive-web-pages-with-bootstrap-and-tailwind-css) | `exp04-bootstrap-tailwind/` | [Open Webpage](exp04-bootstrap-tailwind/) · [Docs](exp04-bootstrap-tailwind/README.md) | Open `index.html` in browser | Component-first vs utility-first CSS, breakpoints, mobile drawer |
| **05** | [JS Arrays, Objects & Functions](#exp-05--javascript-arrays-objects-and-functions) | `exp05-js-arrays-objects-functions/` | [Open Webpage](exp05-js-arrays-objects-functions/) · [Docs](exp05-js-arrays-objects-functions/README.md) | Open `index.html` or `node tests.js` | Array methods, object destructuring, closures, Student Data Manager |
| **07 & 08** | [ES6, DOM Manipulation & Event Handling](#exp-07--08--es6-dom-manipulation-and-event-handling) | `exp07-08-es6-dom-events/` | [Open Webpage](exp07-08-es6-dom-events/) · [To-Do App](exp07-08-es6-dom-events/todo/) · [Docs](exp07-08-es6-dom-events/README.md) | Live Server or `node tests.js` | ES6 classes/modules, `async`/`await`, DOM updates, event delegation |
| **09, 10 & 11** | [AJAX, XML, JSON, jQuery & Node API](#exp-09-10--11--ajax-xml-json-jquery--nodejs-api-integration) | `Experiment09_11/` | [Open Webpage](Experiment09_11/) · [Docs](Experiment09_11/README.md) | `node server.js` or Live Server | `fetch`, `DOMParser` XML, `$.ajax`, `/api/students` & `/api/courses` |
| **15** | [Django To-Do Application](#exp-15--django-to-do-application) | `django_todo_app/` | [View Docs](django_todo_app/) | `python manage.py runserver` | Django MVT, `Task` model CRUD, static files, modular template partials |

---

## Exp 01 – Content Management System (Node.js, Express, MongoDB & EJS)

**Overview:** A server-side rendered Content Management System (**MyCMS**) built with Express 5, the official `mongodb` Node.js driver, and EJS templates connected to `mongodb://127.0.0.1:27017` (`cms_lab` database).

### Files
- [`EXP1/app.js`](EXP1/app.js)
- [`EXP1/package.json`](EXP1/package.json)
- [`EXP1/public/style.css`](EXP1/public/style.css)
- [`EXP1/views/`](EXP1/views/index.ejs) (`index.ejs`, `new.ejs`, `post.ejs`)
- [Full Project Documentation](EXP1/)

### How to Run
```powershell
cd EXP1
npm install
node app.js
```
Open **http://localhost:3000** in your browser (requires local MongoDB running on port `27017`).

### Key Features
- `GET /`: Lists stored entries from `posts` sorted by `createdAt` descending.
- `GET /new` & `POST /posts`: Form submission for adding titled entries with author metadata.
- `GET /posts/:id`: Detailed post view querying documents by `ObjectId` with `404` handling.

---

## Exp 04 – Responsive Web Pages with Bootstrap and Tailwind CSS

**Overview:** Builds the same responsive landing page (**NovaGrid Studio**) in both **Bootstrap 5.3** and **Tailwind CSS** to compare component-first vs utility-first workflows, breakpoints (`< 768px`, `768px–991px`, `>= 1024px`), and class tradeoffs.

### Files & Live Pages
- [Launcher & Class Mapping Table (`exp04-bootstrap-tailwind/index.html`)](exp04-bootstrap-tailwind/)
- [Bootstrap 5.3 Version (`bootstrap.html`)](exp04-bootstrap-tailwind/bootstrap.html)
- [Tailwind CSS Version (`tailwind.html`)](exp04-bootstrap-tailwind/tailwind.html)
- [Experiment Documentation](exp04-bootstrap-tailwind/README.md)

---

## Exp 05 – JavaScript Arrays, Objects, and Functions

**Course Outcome:** CO2 – Create and build web pages and applications  
**PBL Activity:** Student Data Management Utility using Arrays and Objects  
**Overview:** Interactive web application and modular Node.js scripts covering mutating/non-mutating array operations, object destructuring/optional chaining, closures/higher-order functions, and a validated Student Data Management Utility (`createDataManager`).

### Directory Structure
```text
exp05-js-arrays-objects-functions/
├── index.html
├── styles.css
├── app.js
├── tests.js
└── js/
    ├── 01_arrays.js
    ├── 02_objects.js
    ├── 03_functions.js
    └── dataManager.js
```

### Links & Verification
- [Open Interactive Web App](exp05-js-arrays-objects-functions/)
- [Experiment Documentation](exp05-js-arrays-objects-functions/README.md)
- Automated verification:
  ```powershell
  cd exp05-js-arrays-objects-functions
  node tests.js
  ```

---

## Exp 07 & 08 – ES6, DOM Manipulation, and Event Handling

**Overview:** Interactive Lab Hub demonstrating ES6 features (`let`/`const`, arrow functions, classes, ES modules, `async`/`await`), DOM manipulation (`createElement`, `classList.toggle`, traversal), and event handling (bubbling, `stopPropagation()`, delegation), plus a standalone ES6 To-Do List application.

### Links & Verification
- [Open Interactive Lab Hub](exp07-08-es6-dom-events/)
- [Open ES6 To-Do App](exp07-08-es6-dom-events/todo/)
- [Experiment Documentation](exp07-08-es6-dom-events/README.md)
- Automated verification:
  ```powershell
  cd exp07-08-es6-dom-events
  node tests.js
  ```

---

## Exp 09, 10 & 11 – AJAX, XML, JSON, jQuery & Node.js API Integration

**Overview:** Interactive Student Directory & Course Directory built with `Fetch API`, `DOMParser` for XML, `jQuery $.ajax`, live client-side filtering, 404 error handling, and a zero-dependency Node.js HTTP server exposing `/api/students` and `/api/courses`.

### Directory Structure
```text
Experiment09_11/
├── index.html
├── style.css
├── app.js
├── server.js
├── students.json
├── students.xml
├── courses.json
└── tests.js
```

### How to Run
- **Static Live Page:** [Open Interactive Student & Course Directory](Experiment09_11/) (or [Experiment Documentation](Experiment09_11/README.md))
- **With Node.js API Backend (`/api/students` & `/api/courses`):**
  ```powershell
  cd Experiment09_11
  node server.js
  ```
  Open **http://localhost:3000** or run `node tests.js`.

---

## Exp 15 – Django To-Do Application

**Overview:** Full-stack Django To-Do web application using SQLite, modular Jinja/Django templates (`base.html`, `partials/_navbar.html`, `partials/_task_item.html`, `partials/_footer.html`), static CSS/JS/logo assets, Django Admin integration, and full task CRUD (`task_list`, `add_task`, `toggle_task`, `delete_task`).

### Files
- [`django_todo_app/manage.py`](django_todo_app/manage.py)
- [`django_todo_app/todo/models.py`](django_todo_app/todo/models.py)
- [`django_todo_app/todo/views.py`](django_todo_app/todo/views.py)
- [`django_todo_app/todo/urls.py`](django_todo_app/todo/urls.py)
- [Full Project Documentation](django_todo_app/)

### How to Run
```powershell
cd django_todo_app
.\venv\Scripts\activate
python manage.py runserver
```
Open **http://127.0.0.1:8000/** (or run `python manage.py test`).
