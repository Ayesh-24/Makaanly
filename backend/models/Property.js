const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: ["house", "plot", "shop", "office"], required: true },
    purpose: { type: String, enum: ["sale", "rent"], required: true },
    price: { type: Number, required: true },
    area: { type: Number, required: true },
    areaUnit: { type: String, enum: ["Marla", "Kanal", "Sq Ft"], default: "Marla" },
    beds: { type: Number, default: 0 },
    baths: { type: Number, default: 0 },
    location: { type: String, required: true },
    description: { type: String, default: "" },
    images: { type: [String], default: [] }, // Cloudinary URLs
    agent: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    // Listings go live immediately (owner's decision, 2026-11-29).
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "approved" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
