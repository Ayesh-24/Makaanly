const express = require("express");
const Property = require("../models/Property");
const { protect, verifiedAgent } = require("../middleware/auth");

const router = express.Router();

// GET /api/properties — public list of approved properties
// Filters: ?category=house&purpose=sale&maxPrice=10000000&q=Al Fareed
router.get("/", async (req, res) => {
  const filter = { status: "approved" };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.purpose) filter.purpose = req.query.purpose;
  if (req.query.maxPrice) filter.price = { $lte: Number(req.query.maxPrice) };
  if (req.query.q) {
    filter.$or = [
      { title: { $regex: req.query.q, $options: "i" } },
      { location: { $regex: req.query.q, $options: "i" } },
    ];
  }
  const properties = await Property.find(filter)
    .populate("agent", "name phone agency verified")
    .sort({ createdAt: -1 });
  res.json(properties);
});

// GET /api/properties/:id — single property
router.get("/:id", async (req, res) => {
  const property = await Property.findById(req.params.id).populate(
    "agent",
    "name phone agency verified"
  );
  if (!property) return res.status(404).json({ message: "Property not found" });
  res.json(property);
});

// POST /api/properties — verified agents only (listing starts as "pending" until admin approves)
router.post("/", protect, verifiedAgent, async (req, res) => {
  const property = await Property.create({ ...req.body, agent: req.user._id });
  res.status(201).json(property);
});

// PUT /api/properties/:id — owner updates their listing
router.put("/:id", protect, async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });
  if (String(property.agent) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }
  Object.assign(property, req.body);
  await property.save();
  res.json(property);
});

// DELETE /api/properties/:id — owner deletes their listing
router.delete("/:id", protect, async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });
  if (String(property.agent) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }
  await property.deleteOne();
  res.json({ message: "Property deleted" });
});

module.exports = router;
