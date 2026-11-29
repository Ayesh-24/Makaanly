const express = require("express");
const Enquiry = require("../models/Enquiry");
const Property = require("../models/Property");
const { protect } = require("../middleware/auth");

const router = express.Router();

// POST /api/enquiries — public: a buyer sends an enquiry about a property
router.post("/", async (req, res) => {
  const { propertyId, name, phone, message } = req.body || {};
  if (!propertyId || !name || !phone) {
    return res.status(400).json({ message: "Property, name and phone are required" });
  }
  const property = await Property.findById(propertyId);
  if (!property) return res.status(404).json({ message: "Property not found" });
  const enquiry = await Enquiry.create({
    property: property._id,
    agent: property.agent,
    name,
    phone,
    message,
  });
  res.status(201).json(enquiry);
});

// GET /api/enquiries/mine — agent sees enquiries for their properties
router.get("/mine", protect, async (req, res) => {
  const enquiries = await Enquiry.find({ agent: req.user._id })
    .populate("property", "title price")
    .sort({ createdAt: -1 });
  res.json(enquiries);
});

module.exports = router;
