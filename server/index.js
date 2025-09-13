// Import required modules
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
// UUID generator for unique IDs
const { v4: uuidv4 } = require("uuid");

const app = express();
const port = 5000;

// Middleware
app.use(express.json()); // To parse JSON request bodies
app.use(cors()); // Enable Cross-Origin requests (required for frontend)

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Mysql@97532",
  database: "users",
});

// Connect to database and log any errors
db.connect((error) => {
  if (error) {
    console.error("Database connection failed:", error);
  } else {
    console.log("Connected to MySQL database.");
  }
});

// Test route to check if backend is running
app.get("/", (req, res) => {
  return res.send("Connected to backend.");
});

// GET all users
app.get("/user", (req, res) => {
  const sql = "SELECT * FROM user";
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err }); // Use proper HTTP status code
    } else {
      return res.json(result);
    }
  });
});

// CREATE a new user
app.post("/user", (req, res) => {
  const { name, password, age } = req.body;

  // Validation: ensure all required fields are provided
  if (!name || !password || !age) {
    return res
      .status(400)
      .json({ error: "Name, password, and age are required." });
  }

  const id = uuidv4(); // Generate unique UUID for the user
  const sql =
    "INSERT INTO `user` (id, `name`, `password`, `age`) VALUES (?, ?, ?, ?);";

  db.query(sql, [id, name, password, age], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    } else {
      return res.status(201).json({ message: "User created successfully", id });
    }
  });
});

// UPDATE a user by ID
app.put("/user/:id", (req, res) => {
  const { id } = req.params;
  const { name, password, age } = req.body;

  // Validation: at least one field should be provided
  if (!name && !password && !age) {
    return res
      .status(400)
      .json({
        error:
          "At least one field (name, password, age) is required to update.",
      });
  }

  const sql = "UPDATE user SET name = ?, password = ?, age = ? WHERE id = ?";
  db.query(sql, [name, password, age, id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    } else if (result.affectedRows === 0) {
      return res.status(404).json({ error: "User not found." });
    } else {
      return res.json({ message: "User updated successfully" });
    }
  });
});

// DELETE a user by ID (optional but recommended for CRUD)
app.delete("/user/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM user WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "User not found." });
    return res.json({ message: "User deleted successfully" });
  });
});

// Start the server
app.listen(port, () => {
  console.log(`App listening on port: ${port}`);
});
