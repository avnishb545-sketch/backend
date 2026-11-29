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

app.use((req, res) => {
  res.status(404).render("404", { url: req.originalUrl });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Exp 12 Express + EJS running on http://localhost:${PORT}`));
}

module.exports = app;
