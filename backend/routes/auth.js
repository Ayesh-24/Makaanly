const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

function signToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });
}

// POST /api/auth/register — register as an agent
router.post("/register", async (req, res) => {
  const { name, email, phone, agency, password } = req.body || {};
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ message: "Name, email, phone and password are required" });
  }
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(400).json({ message: "An account with this email already exists" });
  const user = await User.create({ name, email, phone, agency, password });
  res.status(201).json({
    token: signToken(user),
    user: { id: user._id, name: user.name, email: user.email, verified: user.verified },
  });
});

// POST /api/auth/login — agent login
router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: (email || "").toLowerCase() });
  if (!user || !(await user.matchPassword(password || ""))) {
    return res.status(401).json({ message: "Email or password is incorrect" });
  }
  res.json({
    token: signToken(user),
    user: { id: user._id, name: user.name, email: user.email, verified: user.verified },
  });
});

// GET /api/auth/me — current agent profile
router.get("/me", protect, (req, res) => {
  res.json(req.user);
});

module.exports = router;
