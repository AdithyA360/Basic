require("dotenv").config();        // Load .env file
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// PostgreSQL Connection using .env
const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT,
});

// Test Route
app.get("/", (req, res) => {
  res.send("Backend running...");
});

// ➤ API to insert data
app.post("/add-user", async (req, res) => {
  const { name, phoneno } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO users (name, phoneno) VALUES ($1, $2) RETURNING *",
      [name, phoneno]
    );

    res.json({
      message: "User added successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database insert error" });
  }
});

// ➤ API to fetch all users
app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database fetch error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
