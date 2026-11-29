require("dotenv").config();
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 3007;
const JWT_SECRET = process.env.JWT_SECRET || "dev-jwt-secret-change-me";

app.use(express.json());

// Demo user with bcrypt-hashed password ("upes2026")
const users = [
  {
    id: 1,
    username: "avnish",
    fullName: "Avnish Bhatt",
    sapId: "590016871",
    role: "admin",
    passwordHash: bcrypt.hashSync("upes2026", 10)
  }
];

let books = [
  { id: 1, title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", year: 2017 },
  { id: 2, title: "Node.js Design Patterns", author: "Mario Casciaro", year: 2020 }
];
let nextId = 3;

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing Bearer token" });
  }
  const token = authHeader.slice(7);
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
}

app.post("/auth/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign(
    { sub: user.id, username: user.username, role: user.role, sapId: user.sapId },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
  res.json({ token, tokenType: "Bearer", expiresIn: "1h" });
});

app.get("/auth/me", authenticateJWT, (req, res) => {
  res.json({ user: req.user });
});

app.get("/api/books", (req, res) => {
  const { author } = req.query;
  const result = author
    ? books.filter((b) => b.author.toLowerCase().includes(String(author).toLowerCase()))
    : books;
  res.json(result);
});

app.get("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

app.post("/api/books", authenticateJWT, (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "title and author are required" });
  }
  const created = { id: nextId++, title, author, year: Number(year) || new Date().getFullYear() };
  books.push(created);
  res.status(201).json(created);
});

app.put("/api/books/:id", authenticateJWT, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  const { title, author, year } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;
  if (year) book.year = Number(year);
  res.json(book);
});

app.delete("/api/books/:id", authenticateJWT, (req, res) => {
  const idx = books.findIndex((b) => b.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Book not found" });
  const [removed] = books.splice(idx, 1);
  res.json({ deleted: removed });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Exp 07 & 08 JWT REST API listening on http://localhost:${PORT}`));
}

module.exports = app;
