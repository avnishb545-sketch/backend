# Assignment 01: Persistent Notes App (L07 Section 12)

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871

Implements all **Must Have** and **Nice to Have (Stretch Goal)** requirements from Lecture L07 (*LocalStorage, SessionStorage and JSON*).

## Features Implemented
- **Must Have:**
  - Add new notes with non-empty validation (`id`, `text`, `category`, `completed`, `createdAt`, `updatedAt`).
  - Persist notes in `localStorage` under the `"notes"` key using `JSON.stringify()` / `JSON.parse()`.
  - Load and render saved notes automatically on page load.
  - Inline Edit (updates `updatedAt`) and Delete individual notes.
- **Stretch Goals (Full Marks Extras):**
  - Mark notes as Complete / Active.
  - Live Search + Status Filter (`All`/`Active`/`Completed`) + Category Filter (`Personal`, `Study`, `Work`, `Ideas`).
  - Export / Import notes as `.json` backup files.
  - Dark / Light mode toggle persisted in `localStorage` (`"notes_theme"`).
  - Drag-and-drop reordering (`draggable="true"`) + accessible `↑` / `↓` buttons.
  - `sessionStorage` draft auto-save (`"note_draft"`) and live `localStorage.getItem("notes")` JSON inspector.

## How to Run & Verify
1. Open `index.html` in any browser (or via VS Code Live Server).
2. Open DevTools (`F12`) → **Application → Local Storage** to verify the `"notes"` key, or run `console.table(JSON.parse(localStorage.getItem("notes")))` in the Console tab.
3. Run automated Node.js unit tests:
   ```powershell
   node tests.js
   ```
