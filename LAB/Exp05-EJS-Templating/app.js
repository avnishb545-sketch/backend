const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3005;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

const students = [
  { id: 1, name: "Avnish Bhatt", sapId: "590016871", branch: "CSE", score: 94 },
  { id: 2, name: "Rohan Verma", sapId: "590016902", branch: "CSE", score: 88 },
  { id: 3, name: "Ananya Sharma", sapId: "590017114", branch: "IT", score: 91 }
];

app.get("/", (req, res) => {
  res.render("index", { title: "Exp 05 – EJS Portal", count: students.length });
});

app.get("/students", (req, res) => {
  res.render("students", { students });
});

app.get("/students/new", (req, res) => {
  res.render("form", { error: null });
});

app.post("/students", (req, res) => {
  const { name, sapId, branch, score } = req.body;
  if (!name || !sapId) {
    return res.status(400).render("form", { error: "Name and SAP ID are required." });
  }
  students.push({
    id: students.length + 1,
    name: name.trim(),
    sapId: sapId.trim(),
    branch: (branch || "CSE").trim(),
    score: Number(score) || 0
  });
  res.redirect("/students");
});

app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).render("404", { url: req.originalUrl });
  res.render("student-detail", { student });
});

app.use((req, res) => {
  res.status(404).render("404", { url: req.originalUrl });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Exp 05 EJS server running on http://localhost:${PORT}`));
}

module.exports = app;
