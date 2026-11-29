const express = require("express");
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/api/health", (req, res) => res.json({ status: "ok", app: "Makaanly API" }));

// TEMPORARY diagnostic: reports DB connection details without any secret values
app.get("/api/dbcheck", async (req, res) => {
  const dns = require("dns").promises;
  const net = require("net");
  const tls = require("tls");
  const mongoose = require("mongoose");
  const uri = process.env.MONGODB_URI || "";
  const out = { hasUri: !!uri, readyState: mongoose.connection.readyState };
  const tcpTest = (host, port) =>
    new Promise((resolve) => {
      const s = net.connect({ host, port, timeout: 8000 }, () => {
        s.destroy();
        resolve("tcp-ok");
      });
      s.on("timeout", () => { s.destroy(); resolve("tcp-timeout"); });
      s.on("error", (e) => resolve("tcp-" + (e.code || "error")));
    });
  const tlsTest = (host, port) =>
    new Promise((resolve) => {
      const s = tls.connect({ host, port, servername: host, timeout: 8000 }, () => {
        s.destroy();
        resolve("tls-ok");
      });
      s.on("timeout", () => { s.destroy(); resolve("tls-timeout"); });
      s.on("error", (e) => resolve("tls-" + (e.code || "error")));
    });
  try {
    const u = new URL(uri);
    out.scheme = u.protocol;
    out.host = u.hostname;
    out.db = u.pathname;
    out.user = u.username;
    out.hasPassword = !!u.password;
    try {
      const srv = await dns.resolveSrv("_mongodb._tcp." + u.hostname);
      out.srvCount = srv.length;
      out.srvHosts = srv.map((s) => s.name + ":" + s.port);
      out.tests = {};
      for (const s of srv) {
        out.tests[s.name] = { tcp: await tcpTest(s.name, s.port), tls: await tlsTest(s.name, s.port) };
      }
    } catch (e) {
      out.srvError = e.code || e.message;
    }
  } catch (e) {
    out.uriParseError = "invalid URI format";
  }
  res.json(out);
});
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
