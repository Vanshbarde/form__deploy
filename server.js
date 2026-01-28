// load env variables FIRST
require("dotenv").config();
console.log("ENV CHECK:", process.env.DATABASE_URL);
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

// PostgreSQL connection (Neon)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// test DB connection on startup
pool.query("SELECT NOW()")
  .then(() => console.log("✅ Connected to Neon PostgreSQL"))
  .catch(err => {
    console.error("❌ DB connection failed:", err.message);
    process.exit(1);
  });

// API route
app.post("/register", async (req, res) => {
  const { name, phone, email } = req.body;

  if (!name || !phone || !email) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    await pool.query(
      "INSERT INTO citizens (name, phone, email) VALUES ($1, $2, $3)",
      [name, phone, email]
    );

    res.status(201).json({ message: "Data saved successfully" });

  } catch (err) {
    console.error("INSERT ERROR:", err.message);

    if (err.code === "23505") {
      return res.status(400).json({ message: "Email already exists" });
    }

    res.status(500).json({ message: "Database error" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
  console.log("DB URL:", process.env.DATABASE_URL ? "Loaded" : "Missing");
});
