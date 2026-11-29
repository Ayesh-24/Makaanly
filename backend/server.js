const express = require("express");
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

connectDB();

app.get("/api/health", (req, res) => res.json({ status: "ok", app: "Makaanly API" }));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/properties", require("./routes/properties"));
app.use("/api/enquiries", require("./routes/enquiries"));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Makaanly API running on port ${PORT}`));
}

module.exports = app;
