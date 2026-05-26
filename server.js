const express = require("express");
const db = require("./config/connection");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 7777;

// Middleware
app.use(express.json());

// Mount API routes directly
app.use("/api", require("./routes/api"));

// Default route
app.get("/", (req, res) => {
  res.send("API running");
});

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});