# Backend Development – UPES 2026

**Author:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Course:** Backend Development (`CSFS3008P`) | UPES, Dehradun  
**Live Portal:** [https://avnishb545-sketch.github.io/backend/](https://avnishb545-sketch.github.io/backend/)  
**Repository:** [https://github.com/avnishb545-sketch/backend](https://github.com/avnishb545-sketch/backend)

---

## Repository Structure

This repository holds my laboratory experiments, theory coursework, and assignments for the Backend Development course. Every directory and documentation link opens directly as a webpage on GitHub Pages.

### 1. [Laboratory Experiments (`LAB/`)](LAB/)

Practical implementations covering responsive CSS frameworks, JavaScript data structures, ES6 & DOM events, AJAX/XML/JSON/jQuery with Node.js APIs, a MongoDB-backed CMS, and a Django To-Do application.

| Experiment | Title | Webpage | Core Focus |
|---|---|---|---|
| **Exp 01 (CMS)** | Content Management System (Node, Express & MongoDB) | [View Docs](LAB/EXP1/) | Express 5 routing, EJS SSR, MongoDB CRUD (`cms_lab`), `ObjectId` lookup |
| **Exp 04** | Responsive Web Design (Bootstrap & Tailwind CSS) | [Open Webpage](LAB/exp04-bootstrap-tailwind/) ([Docs](LAB/exp04-bootstrap-tailwind/README.md)) | Bootstrap 5.3 vs Tailwind CSS breakpoints, utility vs component patterns |
| **Exp 05** | JS Arrays, Objects & Functions | [Open Webpage](LAB/exp05-js-arrays-objects-functions/) ([Docs](LAB/exp05-js-arrays-objects-functions/README.md)) | Array/object methods, closures, Student Data Management Utility |
| **Exp 07 & 08** | ES6, DOM Manipulation & Event Handling | [Open Webpage](LAB/exp07-08-es6-dom-events/) ([To-Do App](LAB/exp07-08-es6-dom-events/todo/)) | ES6 modules/classes, `async`/`await`, DOM updates, event delegation |
| **Exp 09, 10 & 11** | AJAX, XML, JSON, jQuery & Node.js API | [Open Webpage](LAB/Experiment09_11/) ([Docs](LAB/Experiment09_11/README.md)) | `Fetch API`, `DOMParser` XML, `jQuery $.ajax`, `/api/students` & `/api/courses` |
| **Exp 15** | Django To-Do Application | [View Docs](LAB/django_todo_app/) | Django MVT, `Task` model CRUD, static files, modular template partials |

Open the full [Laboratory Experiments Index](LAB/) for setup steps, directory trees, and test commands.

---

### 2. [Theory Coursework and Assignments (`Theory/`)](Theory/)

Includes theory assignments with written reports, interactive web apps, and SQL/NoSQL script viewers:

- **Assignment 1:** [Persistent Notes App Report](Theory/assignment01-notes-app/README.md) and [Live Notes App](Theory/assignment01-notes-app/)
- **Assignment 2:** [PostgreSQL JSONB Report](Theory/590016871assignment2.m/590016871assignment2.md) and [SQL & MongoDB Script Viewer](Theory/590016871assignment2.m/viewer.html)

Open the [Theory Coursework Index](Theory/) for full details across all assignments.

---

### 3. [Content Management System (`LAB/EXP1/`)](LAB/EXP1/)

A server-side rendered Content Management System (**MyCMS**) built with **Node.js**, **Express 5**, **MongoDB**, and **EJS** templates connected to a local MongoDB instance (`cms_lab` database, `posts` collection).

- `GET /`: Lists stored entries sorted by `createdAt` descending.
- `GET /new` and `POST /posts`: Form interface and persistence for titled entries with author metadata.
- `GET /posts/:id`: Detailed view querying documents via BSON `ObjectId` with `404` fallback.

Open the [CMS Project Page](LAB/EXP1/) for route tables, directory layout, and setup steps.
