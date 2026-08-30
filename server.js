const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (_req, res) => {
  res.json({ ok: true, name: "Black 1", version: "1.0.0" });
});

app.listen(PORT, () => {
  console.log(`Black 1 is running on http://localhost:${PORT}`);
});