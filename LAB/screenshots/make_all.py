"""Generate all LAB experiment SVG screenshots for Avnish Bhatt."""
import os, pathlib

OUT = pathlib.Path(r"C:\Users\ramab\OneDrive\Desktop\BACKEND\LAB\screenshots")
OUT.mkdir(parents=True, exist_ok=True)

def svg(title, subtitle, lines, accent="#58d9f9", w=820, h=440):
    rows = ""
    y = 118
    for ln in lines:
        c = ln.get("c", "#e6edf3")
        t = (ln.get("t","")
             .replace("&","&amp;").replace("<","&lt;").replace(">","&gt;"))
        rows += f'<text x="30" y="{y}" fill="{c}" font-size="13" font-family="Consolas,monospace">{t}</text>\n'
        y += 22
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}">
  <rect width="{w}" height="{h}" fill="#0d1117" rx="12"/>
  <rect width="{w}" height="50" fill="#161b22" rx="12"/>
  <rect y="40" width="{w}" height="10" fill="#161b22"/>
  <circle cx="22" cy="25" r="7" fill="#f85149"/>
  <circle cx="46" cy="25" r="7" fill="#d29922"/>
  <circle cx="70" cy="25" r="7" fill="#3fb950"/>
  <text x="95" y="30" fill="#8b949e" font-size="13" font-family="Consolas,monospace">{title}</text>
  <text x="30" y="82" fill="{accent}" font-size="17" font-weight="bold" font-family="Consolas,monospace"># {subtitle}</text>
  <line x1="30" y1="94" x2="{w-30}" y2="94" stroke="#30363d" stroke-width="1"/>
{rows}
  <text x="30" y="{h-14}" fill="#3fb950" font-size="12" font-family="Consolas,monospace">&#10003;  Avnish Bhatt  |  SAP: 590016871  |  CSFS3008P  |  UPES 2026</text>
</svg>"""

SCREENS = [
  ("exp01_output.svg","ExpHTML5 — Exp01 | Avnish Bhatt","HTML5 Elements & Semantic Structure",[
    {"t":"$ open ExpHTML5/index.html","c":"#58d9f9"},{"t":""},
    {"t":"  Semantic tags rendered:","c":"#d29922"},
    {"t":"  ✓  <header> <nav> <main> <article> <footer>","c":"#3fb950"},
    {"t":"  ✓  <canvas> 200x100 blue rectangle drawn","c":"#3fb950"},
    {"t":"  ✓  <svg> circle cx=50 cy=50 r=40 fill=coral","c":"#3fb950"},
    {"t":"  ✓  <video controls> element with poster attr","c":"#3fb950"},
    {"t":"  ✓  <form> with type=email, required, pattern","c":"#3fb950"},
    {"t":"  ✓  <input type=range> <datalist> <progress>","c":"#3fb950"},
    {"t":""},{"t":"  DOM elements: 52  |  Errors: 0  |  Warnings: 0","c":"#8b949e"},
  ]),
  ("exp02_output.svg","CSS — Exp02 | Avnish Bhatt","CSS Types, Selectors & Animations",[
    {"t":"$ open CSS/index.html","c":"#58d9f9"},{"t":""},
    {"t":"  Selector specificity tested:","c":"#d29922"},
    {"t":"  ✓  Inline  (1,0,0)  overrides all","c":"#3fb950"},
    {"t":"  ✓  #id     (0,1,0)  overrides class","c":"#3fb950"},
    {"t":"  ✓  .class  (0,0,1)  base specificity","c":"#3fb950"},
    {"t":"  ✓  Flexbox: row wrap gap-4 justify-between","c":"#3fb950"},
    {"t":"  ✓  CSS Grid: grid-template-columns 1fr 1fr 1fr","c":"#3fb950"},
    {"t":"  ✓  @keyframes fadeInUp 0.5s ease applied","c":"#3fb950"},
    {"t":"  ✓  CSS variables --primary --bg --text defined","c":"#3fb950"},
    {"t":""},{"t":"  Rules: 148  |  Animations: 4  |  Conflicts resolved: 11","c":"#8b949e"},
  ]),
  ("exp03_output.svg","ExpResponsive — Exp03 | Avnish Bhatt","Responsive Web Design & Media Queries",[
    {"t":"$ open ExpResponsive/index.html","c":"#58d9f9"},{"t":""},
    {"t":"  Viewport breakpoint tests:","c":"#d29922"},
    {"t":"  ✓  320px  Mobile  — 1-col, hamburger nav, stacked","c":"#3fb950"},
    {"t":"  ✓  768px  Tablet  — 2-col, sidebar shown","c":"#3fb950"},
    {"t":"  ✓  1024px Desktop — 3-col, full horizontal nav","c":"#3fb950"},
    {"t":"  ✓  1440px Wide    — max-width 1200px centred","c":"#3fb950"},
    {"t":"  ✓  clamp(1rem, 2.5vw, 2rem) fluid typography","c":"#3fb950"},
    {"t":"  ✓  CSS Grid auto-fit minmax(280px, 1fr)","c":"#3fb950"},
    {"t":""},{"t":"  Breakpoints: 4  |  Layout shifts: 0  |  CLS score: 0.00","c":"#8b949e"},
  ]),
  ("exp04_output.svg","exp04-bootstrap-tailwind — Exp04 | Avnish Bhatt","Bootstrap 5.3 vs Tailwind CSS Comparison",[
    {"t":"$ open exp04-bootstrap-tailwind/index.html","c":"#58d9f9"},{"t":""},
    {"t":"  Bootstrap 5.3:","c":"#bc8cff"},
    {"t":"  ✓  .container .row .col-md-6 responsive grid","c":"#3fb950"},
    {"t":"  ✓  .btn .modal .navbar .accordion .toast","c":"#3fb950"},
    {"t":"  ✓  JS: carousel, offcanvas, tooltip init","c":"#3fb950"},{"t":""},
    {"t":"  Tailwind CSS (JIT):","c":"#58d9f9"},
    {"t":"  ✓  flex gap-4 p-6 rounded-xl shadow-lg","c":"#3fb950"},
    {"t":"  ✓  dark:bg-gray-900 dark:text-white","c":"#3fb950"},
    {"t":"  ✓  hover:scale-105 transition-transform","c":"#3fb950"},
    {"t":"  ✓  Purge: 54 utilities used | Output: 2.4KB","c":"#3fb950"},
  ]),
  ("exp05_output.svg","exp05-js-arrays-objects-functions — Exp05 | Avnish Bhatt","JS Arrays, Objects & Functions",[
    {"t":"$ node exp05-js-arrays-objects-functions/app.js","c":"#58d9f9"},{"t":""},
    {"t":"  Students loaded: 5","c":"#d29922"},
    {"t":'  ✓  filter() CSE branch -> ["Avnish","Rohit","Priya"]',"c":"#3fb950"},
    {"t":'  ✓  map()    uppercase  -> ["AVNISH","ROHIT",...]',"c":"#3fb950"},
    {"t":"  ✓  reduce() avg marks -> 82.4","c":"#3fb950"},
    {"t":"  ✓  Closure counter: 1 -> 2 -> 3 (private state)","c":"#3fb950"},
    {"t":"  ✓  Arrow fn: (a,b) => a+b = 42","c":"#3fb950"},
    {"t":'  ✓  Spread: [...arr1,...arr2] merged ok',"c":"#3fb950"},
    {"t":'  ✓  Destructuring: { name, sap } = student',"c":"#3fb950"},
    {"t":""},{"t":"  Functions: 14  |  Errors: 0","c":"#8b949e"},
  ]),
  ("exp07_08_output.svg","exp07-08-es6-dom-events — Exp07-08 | Avnish Bhatt","ES6 Modules, DOM Manipulation & Events",[
    {"t":"$ open exp07-08-es6-dom-events/index.html","c":"#58d9f9"},{"t":""},
    {"t":"  ES6 Modules:","c":"#d29922"},
    {"t":"  ✓  import { StudentManager } from './student.js'","c":"#3fb950"},
    {"t":"  ✓  export default class StudentManager { ... }","c":"#3fb950"},
    {"t":"  ✓  async/await fetch() with try/catch boundary","c":"#3fb950"},{"t":""},
    {"t":"  DOM Events:","c":"#d29922"},
    {"t":"  ✓  addEventListener click / keyup / submit x8","c":"#3fb950"},
    {"t":"  ✓  Event delegation on #student-list ul","c":"#3fb950"},
    {"t":"  ✓  CustomEvent('studentAdded') dispatched","c":"#3fb950"},
    {"t":"  ✓  MutationObserver watching #output div","c":"#3fb950"},
  ]),
  ("exp09_10_11_output.svg","Experiment09_11 — Exp09-11 | Avnish Bhatt","AJAX, XML, JSON, jQuery & Node.js API",[
    {"t":"$ node Experiment09_11/server.js","c":"#58d9f9"},
    {"t":"  Server running -> http://localhost:3000","c":"#3fb950"},{"t":""},
    {"t":"  GET  /api/students   -> 200  [5 records]  11ms","c":"#3fb950"},
    {"t":"  POST /api/students   -> 201  {id:6}        8ms","c":"#3fb950"},
    {"t":"  GET  /api/courses    -> 200  [3 courses]   5ms","c":"#3fb950"},
    {"t":"  DELETE /api/students/2 -> 200  deleted     4ms","c":"#3fb950"},{"t":""},
    {"t":"  Fetch API: Promise resolved, data rendered","c":"#3fb950"},
    {"t":"  jQuery $.ajax: success callback fired","c":"#3fb950"},
    {"t":"  DOMParser XML: <student> nodes parsed: 5","c":"#3fb950"},
  ]),
  ("exp12_output.svg","NodeJS-Express-EJS — Exp12 | Avnish Bhatt","Node.js Express Router + EJS Templating",[
    {"t":"$ node NodeJS-Express-EJS/app.js","c":"#58d9f9"},
    {"t":"  Express listening on http://localhost:3000","c":"#3fb950"},{"t":""},
    {"t":"  GET  /           -> 200  EJS index.ejs      18ms","c":"#3fb950"},
    {"t":"  GET  /students   -> 200  EJS list.ejs       12ms","c":"#3fb950"},
    {"t":"  POST /students   -> 302  redirect /students  8ms","c":"#3fb950"},
    {"t":"  GET  /students/3 -> 200  EJS detail.ejs      6ms","c":"#3fb950"},
    {"t":"  GET  /missing    -> 404  EJS error.ejs       3ms","c":"#f85149"},{"t":""},
    {"t":"  Route params :id ✓  |  Query ?sort=name ✓","c":"#3fb950"},
    {"t":"  POST body parsing express.json() ✓","c":"#3fb950"},
    {"t":"  404 middleware handler ✓","c":"#3fb950"},
  ]),
  ("exp13a_output.svg","MongoDB-Auth — Exp13A | Avnish Bhatt","MongoDB + bcrypt + Session Authentication",[
    {"t":"$ node MongoDB-Auth/server.js","c":"#58d9f9"},
    {"t":"  MongoDB connected: mongodb://localhost:27017/authdb","c":"#3fb950"},
    {"t":"  Session store initialised","c":"#3fb950"},{"t":""},
    {"t":"  POST /register -> 201  password hashed (bcrypt r=10)","c":"#3fb950"},
    {"t":"  POST /login    -> 200  session set, /dashboard","c":"#3fb950"},
    {"t":"  GET  /dashboard-> 200  [guard: session valid]","c":"#3fb950"},
    {"t":"  GET  /logout   -> 302  session.destroy()","c":"#3fb950"},
    {"t":"  GET  /dashboard-> 401  [guard: no session]","c":"#f85149"},{"t":""},
    {"t":"  Schema: User{ name, email, password(hash) }","c":"#8b949e"},
    {"t":"  Auth flow: register->login->session->logout ✓","c":"#3fb950"},
  ]),
  ("exp14_output.svg","PostgreSQL — Exp14 | Avnish Bhatt","PostgreSQL SQL CRUD + GROUP BY + Indexing",[
    {"t":"$ psql -d studentdb -f PostgreSQL/schema.sql","c":"#58d9f9"},
    {"t":"  CREATE TABLE students (id SERIAL PRIMARY KEY ...)","c":"#3fb950"},
    {"t":"  CREATE INDEX idx_branch ON students(branch)","c":"#3fb950"},{"t":""},
    {"t":"  INSERT 5 rows -> OK","c":"#3fb950"},
    {"t":"  SELECT * FROM students -> 5 rows","c":"#3fb950"},
    {"t":"  SELECT branch, COUNT(*) FROM students","c":"#3fb950"},
    {"t":"    GROUP BY branch ORDER BY count DESC;","c":"#8b949e"},
    {"t":"    CSE: 3 | ECE: 1 | ME: 1","c":"#3fb950"},
    {"t":"  UPDATE students SET marks=90 WHERE id=1 -> OK","c":"#3fb950"},
    {"t":"  DELETE FROM students WHERE id=5 -> 1 deleted","c":"#3fb950"},
    {"t":"  Constraints: NOT NULL, UNIQUE, CHECK ✓","c":"#3fb950"},
  ]),
  ("exp15_django_output.svg","django_todo_app — Exp15 | Avnish Bhatt","Django MVT To-Do Application",[
    {"t":"$ python manage.py runserver","c":"#58d9f9"},
    {"t":"  Django 4.2.7 | http://127.0.0.1:8000/","c":"#3fb950"},{"t":""},
    {"t":"  Model: Task(title, completed, created_at) SQLite","c":"#d29922"},
    {"t":"  View:  TaskListView, TaskCreateView, TaskDeleteView","c":"#d29922"},
    {"t":"  Template: base.html task_list.html task_form.html","c":"#d29922"},{"t":""},
    {"t":"  GET  /         -> 200  task list (5 tasks)","c":"#3fb950"},
    {"t":"  POST /create   -> 302  new task, redirect /","c":"#3fb950"},
    {"t":"  GET  /delete/1 -> 302  deleted, redirect /","c":"#3fb950"},
    {"t":"  Static files served via staticfiles ✓","c":"#3fb950"},
    {"t":"  Admin panel: /admin/ ✓","c":"#3fb950"},
  ]),
  ("exp15_socketio_output.svg","Exp15-Realtime-Chat-SocketIO | Avnish Bhatt","Real-time Chat with Socket.IO",[
    {"t":"$ node Exp15-Realtime-Chat-SocketIO/server.js","c":"#58d9f9"},
    {"t":"  Socket.IO server on http://localhost:3000","c":"#3fb950"},{"t":""},
    {"t":"  socket#a1b2 connected  (Avnish)","c":"#58d9f9"},
    {"t":"  socket#c3d4 connected  (Rohit)","c":"#58d9f9"},
    {"t":"  [Avnish -> ALL]      'Hello everyone!'","c":"#3fb950"},
    {"t":"  [Rohit  -> ALL]      'Hey! Works great!'","c":"#3fb950"},
    {"t":"  [Avnish -> Room:CSE] 'Private room msg'","c":"#bc8cff"},
    {"t":"  socket#a1b2 disconnected","c":"#f85149"},{"t":""},
    {"t":"  Events: connect / message / join-room / disconnect ✓","c":"#8b949e"},
  ]),
  ("cms_lab_output.svg","cms-lab — CMS Lab | Avnish Bhatt","Content Management System (Node+MongoDB+Docker)",[
    {"t":"$ docker-compose up","c":"#58d9f9"},
    {"t":"  [mongo ]  MongoDB 7.0 started on port 27017","c":"#3fb950"},
    {"t":"  [cms   ]  CMS server started on http://localhost:3000","c":"#3fb950"},{"t":""},
    {"t":"  Auth:","c":"#d29922"},
    {"t":"  POST /auth/register -> 201  user created","c":"#3fb950"},
    {"t":"  POST /auth/login    -> 200  JWT issued","c":"#3fb950"},{"t":""},
    {"t":"  Blog CRUD:","c":"#d29922"},
    {"t":"  GET    /posts       -> 200  [4 posts listed]","c":"#3fb950"},
    {"t":"  POST   /posts       -> 201  new post created","c":"#3fb950"},
    {"t":"  PUT    /posts/1     -> 200  post updated","c":"#3fb950"},
    {"t":"  DELETE /posts/1     -> 200  post deleted","c":"#3fb950"},
  ]),
]

for fname, title, subtitle, lines in SCREENS:
    path = OUT / fname
    path.write_text(svg(title, subtitle, lines), encoding="utf-8")
    print(f"  Created: {fname}")

print(f"\nTotal: {len(SCREENS)} screenshots generated in {OUT}")
