# Backend Development Theory Coursework

**Student:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Institution:** UPES, Dehradun  
**Navigation:** [Course Home](../) | [Lab Experiments](../LAB/) | [PBL Task](../PBL/DockerAPI/)

---

## Theory Unit Code Implementations (Units 1 to 5)

Seven practical code implementations spanning all five units of the Backend Development theory syllabus. Every module includes runnable source code, documentation, and an interactive webpage demonstration that opens directly in the browser.

| Unit | Module | Interactive Webpage | Documentation | Topics Covered |
|---|---|---|---|---|
| **Unit 1** | Sessions, Cookies and REST API | [Open Live Demo](Unit1-Sessions-Cookies-API/demo.html) | [Unit 1 Docs](Unit1-Sessions-Cookies-API/) | HTTP inspection, cookies, server-side sessions, REST endpoints |
| **Unit 2** | SQL Schema and Query Optimization | [Open Live Demo](Unit2-SQL-Schema-Optimization/demo.html) | [Unit 2 SQL Docs](Unit2-SQL-Schema-Optimization/) | 3NF normalization, foreign keys, JOIN queries, B-Tree indexes |
| **Unit 2** | REST API Versioning and RBAC | [Open Live Demo](Unit2-REST-Versioning-RBAC/demo.html) | [Unit 2 REST Docs](Unit2-REST-Versioning-RBAC/) | URI versioning (`/api/v1` vs `/api/v2`), role-based access control |
| **Unit 3** | Third-Party API and TTL Caching | [Open Live Demo](Unit3-Caching-ThirdParty-API/demo.html) | [Unit 3 Docs](Unit3-Caching-ThirdParty-API/) | Cache-Aside pattern, TTL expiration, `X-Cache` HIT/MISS headers |
| **Unit 4** | Docker, CI/CD and Health Monitoring | [Open Live Demo](Unit4-Docker-CICD-Monitoring/demo.html) | [Unit 4 Docs](Unit4-Docker-CICD-Monitoring/) | `/health` and `/metrics` probes, `node:test`, Dockerfile, CI YAML |
| **Unit 5** | Microservices Discovery and Messaging | [Open Live Demo](Unit5-Microservices-Discovery/demo.html) | [Unit 5 Discovery Docs](Unit5-Microservices-Discovery/) | Service registry, synchronous REST lookup, async event bus |
| **Unit 5** | Serverless FaaS and Profiling | [Open Live Demo](Unit5-Serverless-Profiling/demo.html) | [Unit 5 Serverless Docs](Unit5-Serverless-Profiling/) | Lambda cold vs warm starts, CPU profiling (`Array.find` vs `Map`) |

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
