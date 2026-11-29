const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protect routes: requires a valid JWT (Authorization: Bearer <token>)
async function protect(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
  try {
    const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) return res.status(401).json({ message: "User not found" });
    next();
  } catch {
    return res.status(401).json({ message: "Token is not valid" });
  }
}

// Only verified agents can create listings
function verifiedAgent(req, res, next) {
  if (!req.user || (!req.user.verified && req.user.role !== "admin")) {
    return res.status(403).json({ message: "Only verified agents can list properties" });
  }
  next();
}

module.exports = { protect, verifiedAgent };
