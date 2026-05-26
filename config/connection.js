const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("MongoDB connected");
});

db.on("error", (err) => {
  console.log("MongoDB error:", err.message);
});

db.on("disconnected", () => {
  console.log("MongoDB disconnected");
});

module.exports = db;