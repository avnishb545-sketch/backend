const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

const notes = [
  { id: 1, title: "Express Route Params", author: "Avnish Bhatt" },
  { id: 2, title: "Query String Filtering", author: "Avnish Bhatt" }
];

app.get("/", (req, res) => {
  const filter = (req.query.q || "").toLowerCase();
  const filtered = filter
    ? notes.filter((n) => n.title.toLowerCase().includes(filter))
    : notes;
  res.render("index", { notes: filtered, query: req.query.q || "" });
});

app.get("/users/:username", (req, res) => {
  res.render("profile", { username: req.params.username, sapId: "590016871" });
});

app.post("/notes", (req, res) => {
  const title = (req.body.title || "").trim();
  if (title) {
    notes.push({ id: notes.length + 1, title, author: "Avnish Bhatt" });
  }
  res.redirect("/");
});

// Additional Express response types, route params & query routes
app.get("/text", (req, res) => {
  res.send("This is a text response");
});

app.get("/html", (req, res) => {
  res.send("<h1>Hello HTML</h1><p>Exp 12 Express HTML response &mdash; Avnish Bhatt (590016871)</p>");
});

app.get("/json", (req, res) => {
  res.json({
    student: "Avnish Bhatt",
    sapId: "590016871",
    course: "Backend Development"
  });
});

app.get("/status", (req, res) => {
  res.status(200).send("Request successful");
});

app.get("/user/:id", (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

app.get("/search", (req, res) => {
  const { name = "", age = "", q = "" } = req.query;
  res.json({ name, age, q });
});

app.use((req, res) => {
  res.status(404).render("404", { url: req.originalUrl });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Exp 12 Express + EJS running on http://localhost:${PORT}`));
}

module.exports = app;
