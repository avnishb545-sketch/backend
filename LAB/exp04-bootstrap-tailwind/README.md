# Experiment 04: Responsive Web Pages with Bootstrap and Tailwind CSS

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871

## Objective
Build the same responsive landing page (**NovaGrid Studio**) using two CSS frameworks — **Bootstrap 5.3** and **Tailwind CSS** — to compare their design philosophies, common classes, responsive breakpoints, and engineering tradeoffs.

## Files
- `bootstrap.html` — Responsive landing page implemented with Bootstrap 5.3 CSS + JS bundle.
- `tailwind.html` — Identical responsive landing page implemented with Tailwind CSS Play CDN + minimal vanilla JS for the mobile drawer.
- `index.html` — Side-by-side launcher and quick-reference class mapping table.

## How to Run
Open `index.html`, `bootstrap.html`, or `tailwind.html` directly in any modern browser (internet connection required to load the CDN scripts/stylesheets), and resize the browser window or use DevTools Device Toolbar (`< 768px`, `768px–991px`, `>= 1024px`) to inspect responsive behavior.

## Core Philosophies
1. **Bootstrap (Component-first + 12-Column Grid)**
   - Ships pre-designed semantic components (`.navbar`, `.card`, `.btn`, `.alert`, `.form-control`) and interactive JS plugins (`data-bs-toggle="collapse"`).
   - Fast to assemble standard UIs with minimal markup, though bespoke styling often requires overriding default CSS or writing custom classes (such as `.btn-indigo`).
2. **Tailwind CSS (Utility-first Design System)**
   - Ships composable single-purpose classes (`flex`, `grid-cols-1`, `md:grid-cols-2`, `lg:grid-cols-3`, `rounded-2xl`, `hover:bg-indigo-700`).
   - Gives complete visual control directly in HTML without CSS specificity battles, though HTML class lists become longer and interactive behavior (like navbar toggling) requires your own JS or a headless UI library.

## Tradeoffs Summary
| Dimension | Bootstrap 5 | Tailwind CSS |
| :--- | :--- | :--- |
| Learning curve | Low for standard layouts; semantic class names | Moderate; must learn utility vocabulary |
| Customization | Override SCSS variables or add custom CSS | Inline utilities or `tailwind.config` tokens |
| Markup verbosity | Concise HTML | Longer `class="..."` attributes |
| JavaScript included | Yes (Collapse, Modal, Dropdown, Tooltip) | No (CSS-only; pair with vanilla JS/React/Alpine) |
| Production bundle | Larger unless unused SCSS modules are pruned | Very small when built with CLI/PostCSS purge |
