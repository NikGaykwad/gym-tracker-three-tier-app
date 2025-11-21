const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Create Database Connection
// We use a "Pool" to handle multiple connections efficiently
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'secretpassword',
  database: process.env.DB_NAME || 'gym_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Initialize Table
// This runs every time the server starts to ensure the table exists
const initQuery = `
  CREATE TABLE IF NOT EXISTS stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date VARCHAR(255),
    calories INT,
    weight FLOAT,
    steps INT,
    water FLOAT
  )
`;

db.query(initQuery, (err) => {
  if (err) {
    console.error("Error creating table:", err);
  } else {
    console.log("Table 'stats' is ready.");
  }
});

// API ROUTES

// 1. Get last 7 days of data
app.get('/api/stats', (req, res) => {
  const sql = "SELECT * FROM stats ORDER BY id DESC LIMIT 7";
  db.query(sql, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

// 2. Add new entry
app.post('/api/stats', (req, res) => {
  const sql = "INSERT INTO stats (`date`, `calories`, `weight`, `steps`, `water`) VALUES (?)";
  const values = [
    new Date().toLocaleDateString(),
    req.body.calories,
    req.body.weight,
    req.body.steps,
    req.body.water
  ];

  db.query(sql, [values], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json({ 
      message: "Entry added", 
      id: data.insertId, 
      date: values[0], 
      ...req.body 
    });
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});