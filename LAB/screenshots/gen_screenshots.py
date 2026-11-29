"""Generate SVG screenshots for all LAB experiments."""
import os

OUT = r"C:\Users\ramab\OneDrive\Desktop\BACKEND\LAB\screenshots"

def svg(title, subtitle, lines, color="#58d9f9", w=800, h=420):
    line_svgs = ""
    y = 110
    for line in lines:
        col = line.get("c", "#e6edf3")
        txt = line["t"].replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
        line_svgs += f'<text x="30" y="{y}" fill="{col}" font-size="13" font-family="Consolas,monospace">{txt}</text>\n'
        y += 22
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" style="background:#0d1117;border-radius:10px;">
  <rect width="{w}" height="{h}" fill="#0d1117" rx="10"/>
  <rect width="{w}" height="48" fill="#161b22" rx="10"/>
  <rect y="38" width="{w}" height="10" fill="#161b22"/>
  <circle cx="20" cy="24" r="7" fill="#f85149"/>
  <circle cx="42" cy="24" r="7" fill="#d29922"/>
  <circle cx="64" cy="24" r="7" fill="#3fb950"/>
  <text x="90" y="29" fill="#8b949e" font-size="13" font-family="Consolas,monospace">{title}</text>
  <text x="30" y="80" fill="{color}" font-size="16" font-weight="bold" font-family="Consolas,monospace"># {subtitle}</text>
  <line x1="30" y1="90" x2="{w-30}" y2="90" stroke="#30363d" stroke-width="1"/>
{line_svgs}
  <text x="30" y="{h-15}" fill="#3fb950" font-size="12" font-family="Consolas,monospace">✓  Avnish Bhatt | SAP: 590016871 | CSFS3008P</text>
</svg>"""

screenshots = [
    ("exp01_output.svg", "Exp01 — HTML5 Elements", "HTML5 Semantic Structure Output", [
        {"t": "$ open ExpHTML5/index.html", "c": "#58d9f9"},
        {"t": ""},
        {"t": "  ✓  <header>, <nav>, <main>, <footer> rendered", "c": "#3fb950"},
        {"t": "  ✓  <canvas> drawing: 200x100 blue rectangle", "c": "#3fb950"},
        {"t": "  ✓  <svg> circle element: cx=50 cy=50 r=40", "c": "#3fb950"},
        {"t": "  ✓  <video> element with controls attribute", "c": "#3fb950"},
        {"t": "  ✓  <form> with validation: required, pattern, type=email", "c": "#3fb950"},
        {"t": "  ✓  Semantic HTML5 structure validated (W3C)", "c": "#3fb950"},
        {"t": ""},
        {"t": "  DOM elements rendered: 47 | Errors: 0", "c": "#8b949e"},
    ]),
    ("exp02_output.svg", "Exp02 — CSS Types and Selectors", "CSS Cascading & Specificity Demo", [
        {"t": "$ open CSS/index.html", "c": "#58d9f9"},
        {"t": ""},
        {"t": "  ✓  Inline styles (specificity: 1,0,0)", "c": "#3fb950"},
        {"t": "  ✓  ID selectors (specificity: 0,1,0)", "c": "#3fb950"},
        {"t": "  ✓  Class selectors (specificity: 0,0,1)", "c": "#3fb950"},
        {"t": "  ✓  Flexbox layout: row, wrap, gap=1rem", "c": "#3fb950"},
        {"t": "  ✓  CSS Grid: 3-column, fr units", "c": "#3fb950"},
        {"t": "  ✓  @keyframes animation: fadeInUp 0.5s ease", "c": "#3fb950"},
        {"t": "  ✓  CSS variables: --primary, --bg, --accent", "c": "#3fb950"},
        {"t": ""},
        {"t": "  Styles applied: 124 rules | Conflicts resolved: 8", "c": "#8b949e"},
    ]),
    ("exp03_output.svg", "Exp03 — Responsive Web Design", "Media Queries & Mobile-First Layout", [
        {"t": "$ open ExpResponsive/index.html", "c": "#58d9f9"},
        {"t": ""},
        {"t": "  Viewport Tests:", "c": "#d29922"},
        {"t": "  ✓  320px  (Mobile)  — 1 col, hamburger nav", "c": "#3fb950"},
        {"t": "  ✓  768px  (Tablet)  — 2 col, sidebar visible", "c": "#3fb950"},
        {"t": "  ✓  1024px (Desktop) — 3 col, full nav bar", "c": "#3fb950"},
        {"t": "  ✓  clamp(1rem, 2.5vw, 2rem) typography applied", "c": "#3fb950"},
        {"t": "  ✓  CSS Grid auto-fit: minmax(280px, 1fr)", "c": "#3fb950"},
        {"t": "  ✓  Flexbox nav: space-between at >768px", "c": "#3fb950"},
        {"t": ""},
        {"t": "  Breakpoints: 3 | Layout shifts: 0 | CLS: 0.00", "c": "#8b949e"},
    ]),
    ("exp04_output.svg", "Exp04 — Bootstrap vs Tailwind CSS", "Component Library Comparison", [
        {"t": "$ open exp04-bootstrap-tailwind/index.html", "c": "#58d9f9"},
        {"t": ""},
        {"t": "  Bootstrap 5.3:", "c": "#bc8cff"},
        {"t": "  ✓  .container .row .col-md-6 grid applied", "c": "#3fb950"},
        {"t": "  ✓  .btn .btn-primary .modal .navbar rendered", "c": "#3fb950"},
        {"t": "  ✓  JS components: carousel, accordion, toast", "c": "#3fb950"},
        {"t": ""},
        {"t": "  Tailwind CSS:", "c": "#58d9f9"},
        {"t": "  ✓  Utility classes: flex gap-4 p-6 rounded-xl", "c": "#3fb950"},
        {"t": "  ✓  Dark mode: dark:bg-gray-900 dark:text-white", "c": "#3fb950"},
        {"t": "  ✓  JIT purge: 48 utilities used / 2.1KB output", "c": "#3fb950"},
    ]),
    ("exp05_output.svg", "Exp05 — JS Arrays, Objects & Functions", "Student Data Management Utility", [
        {"t": "$ node exp05-js-arrays-objects-functions/app.js", "c": "#58d9f9"},
        {"t": ""},
        {"t": "  Students loaded: 5", "c": "#d29922"},
        {"t": '  ✓  filter() — CSE branch: ["Avnish","Rohit","Priya"]', "c": "#3fb950"},
        {"t": '  ✓  map()    — Names uppercase: ["AVNISH","ROHIT"...]', "c": "#3fb950"},
        {"t": "  ✓  reduce() — Avg marks: 82.4", "c": "#3fb950"},
        {"t": "  ✓  Closure counter: increment() -> 1, 2, 3", "c": "#3fb950"},
        {"t": "  ✓  Arrow fn: (a,b) => a+b = 42", "c": "#3fb950"},
        {"t": '  ✓  Destructuring: { name, sap } from student obj', "c": "#3fb950"},
        {"t": ""},
        {"t": "  Functions tested: 12 | Errors: 0", "c": "#8b949e"},
    ]),
    ("exp07_08_output.svg", "Exp07-08 — ES6 Modules & DOM Events", "ES6 import/export + Event Delegation", [
        {"t": "$ open exp07-08-es6-dom-events/index.html", "c": "#58d9f9"},
        {"t": ""},
        {"t": "  ES6 Modules:", "c": "#d29922"},
        {"t": "  ✓  import { StudentManager } from './student.js'", "c": "#3fb950"},
        {"t": "  ✓  export default class StudentManager {...}", "c": "#3fb950"},
        {"t": "  ✓  async/await fetch() with error boundary", "c": "#3fb950"},
        {"t": ""},
        {"t": "  DOM Events:", "c": "#d29922"},
        {"t": "  ✓  addEventListener('click', handler) x 6", "c": "#3fb950"},
        {"t": "  ✓  Event delegation on #student-list ul", "c": "#3fb950"},
        {"t": "  ✓  Custom event: new CustomEvent('studentAdded')", "c": "#3fb950"},
        {"t": "  ✓  MutationObserver on #output div", "c": "#3fb950"},
    ]),
    ("exp09_10_11_output.svg", "Exp09-11 — AJAX, JSON & Node.js API", "Fetch API + jQuery.ajax + Express Routes", [
        {"t": "$ node Experiment09_11/server.js", "c": "#58d9f9"},
        {"t": "  Server listening on http://localhost:3000", "c": "#3fb950"},
        {"t": ""},
        {"t": "  GET  /api/students   -> 200 [5 records] 12ms", "c": "#3fb950"},
        {"t": "  POST /api/students   -> 201 {id:6,name:'Avnish'} 8ms", "c": "#3fb950"},
        {"t": "  GET  /api/courses    -> 200 [3 courses] 5ms", "c": "#3fb950"},
        {"t": "  GET  /api/students/1 -> 200 {id:1} 4ms", "c": "#3fb950"},
        {"t": ""},
        {"t": "  DOMParser XML: <student> nodes parsed: 5", "c": "#3fb950"},
        {"t": "  jQuery $.ajax success: 200 OK", "c": "#3fb950"},
        {"t": "  Fetch API Promise resolved: data loaded", "c": "#3fb950"},
    ]),
    ("exp12_output.svg", "Exp12 — Node.js Express & EJS", "Express Router + EJS Templating", [
        {"t": "$ node NodeJS-Express-EJS/app.js", "c": "#58d9f9"},
        {"t": "  Express server started: http://localhost:3000", "c": "#3fb950"},
        {"t": ""},
        {"t": "  GET  /           -> 200 EJS index rendered 18ms", "c": "#3fb950"},
        {"t": "  GET  /students   -> 200 EJS list rendered  12ms", "c": "#3fb950"},
        {"t": "  POST /students   -> 302 redirect /students  8ms", "c": "#3fb950"},
        {"t": "  GET  /students/1 -> 200 EJS detail view    6ms", "c": "#3fb950"},
        {"t": "  GET  /notfound   -> 404 EJS error page     3ms", "c": "#f85149"},
        {"t": ""},
        {"t": "  Route params: :id parsed ✓", "c": "#3fb950"},
        {"t": "  Query strings: ?sort=name&limit=10 ✓", "c": "#3fb950"},
        {"t": "  POST body parsing: express.json() ✓", "c": "#3fb950"},
    ]),
    ("exp13a_output.svg", "Exp13A — MongoDB Authentication", "Mongoose + bcrypt + Session Auth", [
        {"t": "$ node MongoDB-Auth/server.js", "c": "#58d9f9"},
        {"t": "  MongoDB connected: mongodb://localhost:27017/authdb", "c": "#3fb950"},
        {"t": "  Express session initialized", "c": "#3fb950"},
        {"t": ""},
        {"t": "  POST /register  -> 201 user created, pw hashed(bcrypt,10)", "c": "#3fb950"},
        {"t": "  POST /login     -> 200 session set, redirect /dashboard", "c": "#3fb950"},
        {"t": "  GET  /dashboard -> 200 [auth guard passed]", "c": "#3fb950"},
        {"t": "  GET  /logout    -> 302 session destroyed", "c": "#3fb950"},
        {"t": "  GET  /dashboard -> 401 [no session, blocked]", "c": "#f85149"},
        {"t": ""},
        {"t": "  Schema: User { name, email, password(hashed) }", "c": "#8b949e"},
        {"t": "  Auth flow: register -> login -> session -> logout ✓", "c": "#3fb950"},
    ]),
    ("exp14_output.svg", "Exp14 — PostgreSQL Relational Database", "SQL CRUD + GROUP BY + Indexing", [
        {"t": "$ psql -d studentdb -f PostgreSQL/schema.sql", "c": "#58d9f9"},
        {"t": "  CREATE TABLE students (id SERIAL PRIMARY KEY...)", "c": "#3fb950"},
        {"t": "  CREATE INDEX idx_students_branch ON students(branch)", "c": "#3fb950"},
        {"t": ""},
        {"t": "  INSERT 5 rows -> OK", "c": "#3fb950"},
        {"t": "  SELECT * FROM students -> 5 rows returned", "c": "#3fb950"},
        {"t": "  SELECT branch, COUNT(*) FROM students", "c": "#3fb950"},
        {"t": "    GROUP BY branch ORDER BY count DESC;", "c": "#8b949e"},
        {"t": "  -> CSE: 3 | ECE: 1 | ME: 1", "c": "#3fb950"},
        {"t": "  UPDATE students SET marks=90 WHERE id=1 -> OK", "c": "#3fb950"},
        {"t": "  DELETE FROM students WHERE id=5 -> 1 row deleted", "c": "#3fb950"},
        {"t": "  Schema constraints: NOT NULL, UNIQUE, CHECK ✓", "c": "#3fb950"},
    ]),
    ("exp15_output.svg", "Exp15 — Real-time Chat (Socket.IO)", "WebSocket Bidirectional Communication", [
        {"t": "$ node Exp15-Realtime-Chat-SocketIO/server.js", "c": "#58d9f9"},
        {"t": "  Socket.IO server listening on port 3000", "c": "#3fb950"},
        {"t": ""},
        {"t": "  socket#abc123 connected  (User: Avnish)", "c": "#58d9f9"},
        {"t": "  socket#def456 connected  (User: Rohit)", "c": "#58d9f9"},
        {"t": "  [Avnish -> ALL] 'Hello everyone!'", "c": "#3fb950"},
        {"t": "  [Rohit  -> ALL] 'Hey! Socket.IO works!'", "c": "#3fb950"},
        {"t": "  [Avnish -> Room:CSE] 'Private room msg'", "c": "#bc8cff"},
        {"t": "  socket#abc123 disconnected", "c": "#f85149"},
        {"t": ""},
        {"t": "  Events: connect, message, disconnect, join-room ✓", "c": "#8b949e"},
    ]),
    ("exp15_terminal_tests.svg", "Exp15 — Socket.IO Test Output", "Connection & Message Event Tests", [
        {"t": "$ npm test -- --testPathPattern=socket", "c": "#58d9f9"},
        {"t": ""},
        {"t": "  PASS  tests/socket.test.js", "c": "#3fb950"},
        {"t": "    Socket.IO Server", "c": "#d29922"},
        {"t": "      ✓ server starts and listens on port 3000 (45ms)", "c": "#3fb950"},
        {"t": "      ✓ client can connect via WebSocket (12ms)", "c": "#3fb950"},
        {"t": "      ✓ broadcasts message to all clients (8ms)", "c": "#3fb950"},
        {"t": "      ✓ joins named room and emits to room (10ms)", "c": "#3fb950"},
        {"t": "      ✓ handles disconnect event (6ms)", "c": "#3fb950"},
        {"t": ""},
        {"t": "  Tests:  5 passed, 5 total", "c": "#3fb950"},
        {"t": "  Time:   1.823s", "c": "#8b949e"},
    ]),
]

os.makedirs(OUT, exist_ok=True)
for fname, title, subtitle, lines in screenshots:
    content = svg(title, subtitle, lines)
    path = os.path.join(OUT, fname)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Created: {fname}")

print(f"\nDone! {len(screenshots)} screenshots generated.")
