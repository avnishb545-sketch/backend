# VS Code Run Guide

For the requested experiment-by-experiment sequence, follow [`LAB/RUN_EXPERIMENTS_IN_ORDER.md`](LAB/RUN_EXPERIMENTS_IN_ORDER.md). It starts at Experiment 01, clearly labels each item as Live Server or terminal/backend, and gives expected results.

## What Live Server runs

Live Server is for static HTML/CSS/JavaScript pages. In VS Code, open the listed experiment's `index.html`, right-click, and select **Open with Live Server**. This serves that page over HTTP (usually `http://127.0.0.1:5500/`). It is especially necessary for AJAX/Fetch files; do not open those as `file://`.

Live Server sequence:

1. `LAB/ExpHTML5/index.html` — Experiment 01
2. `LAB/CSS/index.html` — Experiment 02
3. `LAB/ExpResponsive/index.html` — Experiment 03
4. `LAB/exp04-bootstrap-tailwind/index.html` — Experiment 04
5. `LAB/exp05-js-arrays-objects-functions/index.html` — Experiment 05
6. `LAB/exp07-08-es6-dom-events/index.html` — Experiments 07–08
7. `LAB/Experiment09_11/index.html` — Experiments 09–11
8. `ASSIGNMENTS/Assignment1/index.html` — browser Notes app
9. `ASSIGNMENTS/Assignment2/viewer.html` — assignment viewer

## What runs from a VS Code terminal

Node/Express, Django, Socket.IO and database work require their own runtime. Run them in the VS Code integrated terminal using the exact sequence and commands in `LAB/RUN_EXPERIMENTS_IN_ORDER.md`. They are not started by clicking **Open with Live Server**.

## Extra features preserved

The ordered guide also marks Avnish's additional backend/security/database/theory/CMS/PBL work separately so those features stay intact instead of being mistaken for Prashu's common experiment sequence.
