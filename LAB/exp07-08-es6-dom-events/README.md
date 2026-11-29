# Experiment 07 & 08: ES6, DOM Manipulation, and Event Handling

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871

## Contents
- `index.html`, `styles.css`, `js/main.js` — Interactive Lab Hub covering:
  - **Part A (ES6 Features):** `let`/`const`, arrow functions, template literals, destructuring, spread/rest, default parameters, classes (`Animal`/`Dog`), ES modules (`js/math.js` + `js/moduleBridge.js`), promises/`async`/`await`, and enhanced object literals.
  - **Part B (DOM Manipulation):** `textContent`, `classList.toggle`, `setAttribute`/`getAttribute`, `createElement`, `append`/`prepend`/`remove`, and DOM traversal inspection.
  - **Part C (Event Handling):** `addEventListener`, keyboard/input/submit (`preventDefault`), event bubbling vs `stopPropagation()`, and event delegation.
- `todo/index.html`, `todo/app.js`, `todo/todoLogic.js` — Standalone **Section 6 Practical Exercise: ES6 To-Do List** using ES6 `class Task`, spread, destructuring, event delegation (`closest('li[data-id]')`), and filtering.
- `tests.js` — Automated Node.js test suite verifying ES6 features, `js/math.js` ES module imports, and To-Do state helpers.

## How to Run
- **Browser (Recommended):** Open `index.html` or `todo/index.html` with **VS Code Live Server** (required for `<script type="module">` in `js/moduleBridge.js`).
- **Node.js Verification:**
  ```powershell
  node tests.js
  ```
