const express = require("express");
const app = express();
const PORT = process.env.PORT || 3004;

// 1. Application-level request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
  });
  next();
});

// 2. Built-in body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Custom route-level authentication guard
function requireAuthToken(req, res, next) {
  const token = req.headers["x-auth-token"];
  if (!token || token !== "upes-secret-2026") {
    return res.status(401).json({
      error: "Unauthorized",
      hint: "Send header x-auth-token: upes-secret-2026"
    });
  }
  req.user = { name: "Avnish Bhatt", sapId: "590016871", role: "student" };
  next();
}

app.get("/", (req, res) => {
  res.json({
    experiment: "Exp 04 – Express Middleware",
    student: "Avnish Bhatt",
    sapId: "590016871",
    endpoints: ["/api/public", "/api/protected", "/api/echo", "/api/boom"]
  });
});

app.get("/api/public", (req, res) => {
  res.json({ message: "Public route accessible without token." });
});

app.get("/api/protected", requireAuthToken, (req, res) => {
  res.json({ message: "Protected route access granted.", user: req.user });
});

app.post("/api/echo", (req, res) => {
  res.status(201).json({ receivedBody: req.body });
});

app.get("/api/boom", (req, res, next) => {
  const err = new Error("Simulated middleware failure");
  err.status = 500;
  next(err);
});

// 4. Centralized 4-parameter error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
    path: req.originalUrl
  });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Exp 04 Middleware server running on http://localhost:${PORT}`));
}

module.exports = app;
