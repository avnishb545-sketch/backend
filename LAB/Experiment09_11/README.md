# Experiments 9, 10 & 11: AJAX, XML, JSON, jQuery & Interactive Web Development

- **Student:** Avnish Bhatt
- **SAP / Roll No:** 590016871
- **Course:** Backend Development Laboratory (`CSFS3008P`)
- **Topics:** AJAX (`Fetch API` & `jQuery $.ajax`), XML (`DOMParser`), JSON, jQuery DOM Manipulation, and Node.js API Integration.

## Project Structure
- `index.html` — Main interactive Student Directory & Course Directory interface.
- `style.css` — Responsive styling for panels, buttons, filter bar, status banners, and tables.
- `app.js` — Client-side AJAX (`fetch` JSON, `fetch` XML + `DOMParser`, `jQuery $.ajax`), client-side search, Native JS & jQuery course filtering, 404 error simulation, and safe DOM rendering (`textContent`).
- `students.json` & `students.xml` — Matching student records with `id`, `name`, `course`, `email`, and `semester` (Task 1).
- `courses.json` — 5-course dataset for the Course Directory AJAX exercise (Task 4).
- `server.js` — Zero-dependency Node.js HTTP server serving static files plus `/api/students` and `/api/courses` JSON endpoints (Task 5).
- `tests.js` — Automated Node.js test suite verifying data files, XML well-formedness, and backend API routes.

## How to Run

### Option 1: VS Code Live Server (Parts A–F, Tasks 1–4)
Right-click `index.html` in VS Code → **Open with Live Server** (e.g. `http://127.0.0.1:5500/`).

### Option 2: Node.js Backend Server (Includes Task 5 `/api/students`)
```powershell
node server.js
```
Then open `http://localhost:3000` in your browser and click **Load from API (/api/students)**.

### Run Automated Verification
```powershell
node tests.js
```

## Observation Table (Fetch API vs. jQuery AJAX)
| Observation | Fetch API | jQuery AJAX |
| :--- | :--- | :--- |
| Library required | No additional library | jQuery (`3.7.1`) required |
| Request method used | `GET` | `GET` |
| JSON parsing | `response.json()` | `dataType: "json"` |
| Success handling | `try` / `await` | `success` callback |
| Error handling | `catch` + `if (!response.ok)` | `error` callback |
| DOM manipulation | Native JS (`textContent`, `replaceChildren`) | jQuery (`$().text()`, `$().val()`) or Native JS |
