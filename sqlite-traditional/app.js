const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const db = new sqlite3.Database('./database.sqlite');

// Middleware
app.use(express.urlencoded({ extended: true }));

// Create table if not exists
db.run(`CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  price REAL
)`);

// Form route
app.get('/form', (req, res) => {
  res.render('form');
});

// Handle form submission
app.post('/form', (req, res) => {
  const { name, price } = req.body;
  db.run(`INSERT INTO products (name, price) VALUES (?, ?)`, [name, price], function(err) {
    if (err) {
      return res.status(500).send("Error saving product");
    }
    res.send(`Product saved with ID: ${this.lastID}`);
  });
});

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
