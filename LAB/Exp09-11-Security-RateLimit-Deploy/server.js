require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3009;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "http://localhost:3000";

app.use(helmet());
app.use(cors({ origin: ALLOWED_ORIGIN, methods: ["GET", "POST"] }));
app.use(express.json({ limit: "50kb" }));

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
});

const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 10,
  message: { error: "Too many authentication attempts. Try again later." }
});

app.use("/api", generalLimiter);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptimeSeconds: Math.floor(process.uptime()),
    student: "Avnish Bhatt",
    sapId: "590016871"
  });
});

app.get("/api/data", (req, res) => {
  res.json({ message: "Secured API response with Helmet, CORS, and rate limiting." });
});

app.post("/api/auth/login", authLimiter, (req, res) => {
  const { username } = req.body || {};
  res.json({ message: `Login endpoint protected by strict limiter for ${username || "guest"}` });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Exp 09-11 Hardened API running on http://localhost:${PORT}`));
}

module.exports = app;
