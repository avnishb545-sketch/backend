# Lab Experiment 05: JavaScript Arrays, Objects, and Functions

- **Student:** Avnish Bhatt
- **SAP / Roll No:** 590016871
- **Unit:** II
- **Course Outcome:** CO2 – Create and build web pages and applications
- **Bloom's Level:** Apply
- **PBL Activity:** Student Data Management Utility using Arrays and Objects

## Project Structure
- `js/01_arrays.js` — Demonstrates array creation, mutating methods (`push`, `pop`, `shift`, `unshift`, `splice`), non-mutating methods (`slice`, `map`, `filter`, `reduce`, `find`, `some`, `every`, copied `sort`), destructuring, and spread.
- `js/02_objects.js` — Demonstrates object literals, nested objects, `this` methods, dynamic property keys, `Object.keys`/`values`/`entries`, destructuring, optional chaining (`?.`), nullish coalescing (`??`), and immutable spread updates.
- `js/03_functions.js` — Demonstrates function declarations, function expressions, arrow functions, default/rest parameters, higher-order functions (callbacks), and closures.
- `js/dataManager.js` — Reusable Student Data Management Utility (`createDataManager`) implementing validated CRUD, search, multi-criteria filtering, sorting, and `reduce()` analytics.
- `index.html`, `styles.css`, `app.js` — Zero-dependency interactive web app that runs all 3 programs and provides a full UI for the PBL Data Management Utility.
- `tests.js` — Automated Node.js test suite (`node:assert/strict`) verifying all programs and utility edge cases.

## How to Run

### 1. Interactive Web Application (Browser)
Open `index.html` directly in any browser (works offline via `file://` as well as HTTP).

### 2. Node.js CLI Execution & Verification
```powershell
node js/01_arrays.js
node js/02_objects.js
node js/03_functions.js
node js/dataManager.js
node tests.js
```
