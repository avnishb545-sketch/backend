# Backend Development Theory Coursework

**Student:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Institution:** UPES, Dehradun  
**Navigation:** [Course Home](../) | [Lab Experiments](../LAB/)

---

## Coursework & Assignment Index

| Item | Title | Interactive Webpage | Documentation / Report | Topics Covered |
|---|---|---|---|---|
| **Assignment 1** | Persistent Notes App (Web Storage & JSON) | [Open Live Notes App](assignment01-notes-app/) | [Written Report](assignment01-notes-app/README.md) | `localStorage`, `sessionStorage`, `JSON.stringify`/`parse`, inline CRUD, drag-and-drop, `.json` export/import |
| **Assignment 2** | PostgreSQL as SQL + NoSQL (`JSONB`) | [View SQL & MongoDB Scripts](590016871assignment2.m/viewer.html) | [Written Report](590016871assignment2.m/590016871assignment2.md) | `json` vs `jsonb`, hybrid schema, `->`/`->>`/`@>`/`?` operators, GIN indexing, `mongosh` comparison |

---

## Completed Assignments

### 1. [Assignment 1 — Persistent Notes Application (LocalStorage, SessionStorage & JSON)](assignment01-notes-app/README.md)
A client-side notes application built with HTML5, CSS custom properties, and vanilla JavaScript implementing all Must Have and Stretch Goal requirements from Lecture L07. Notes are serialized with `JSON.stringify` and persisted in `localStorage` under `"notes"`, with `sessionStorage` draft auto-save, live search, status/category filters, inline editing, theme persistence, drag-and-drop reordering, `.json` backup export/import, and automated Node.js unit tests (`tests.js`).

- [Written Report](assignment01-notes-app/README.md)
- [Open Live Notes Application](assignment01-notes-app/)

---

### 2. [Assignment 2 — PostgreSQL as SQL and NoSQL: Working with JSONB](590016871assignment2.m/590016871assignment2.md)
A conceptual and hands-on study of hybrid relational + semi-structured document storage in PostgreSQL using `jsonb`. Covers `json` vs `jsonb` storage tradeoffs, strict relational constraints paired with flexible `attributes` JSONB columns, extraction and containment operators (`->`, `->>`, `@>`, `?`), GIN index performance analysis with `EXPLAIN ANALYZE`, and a side-by-side `mongosh` comparison.

- [Written Report](590016871assignment2.m/590016871assignment2.md)
- [View SQL & MongoDB Scripts on Webpage](590016871assignment2.m/viewer.html)
- [Assignment Directory Index](590016871assignment2.m/)
