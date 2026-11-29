const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/exp13a_auth";

app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-session-secret-2026",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 3600000 }
  })
);

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  createdAt: { type: Date, default: Date.now }
});

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model("User", userSchema);

function requireSession(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Authentication required" });
  }
  next();
}

app.post("/auth/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await User.create({ username, email, password });
    res.status(201).json({ id: user._id, username: user.username, email: user.email });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password || "", user.password))) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  req.session.userId = user._id.toString();
  res.json({ message: "Logged in", username: user.username });
});

app.get("/dashboard", requireSession, async (req, res) => {
  const user = await User.findById(req.session.userId); // password excluded by select:false
  res.json({ message: "Welcome to protected dashboard", user });
});

app.post("/auth/logout", (req, res) => {
  req.session.destroy(() => res.json({ message: "Logged out" }));
});

if (require.main === module) {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log("Connected to MongoDB:", MONGO_URI);
      app.listen(PORT, () => console.log(`Exp 13A Auth running on http://localhost:${PORT}`));
    })
    .catch((err) => console.error("MongoDB connection failed:", err.message));
}

module.exports = app;
