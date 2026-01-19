const express = require('express');
const { PrismaClient } = require('@prisma/client');
const path = require('path');

const app = express();
const prisma = new PrismaClient();

app.use(express.urlencoded({ extended: true }));

// Form route
app.get('/form', (req, res) => {
  res.render('form');
});

// Handle form submission
app.post('/form', async (req, res) => {
  const { name, price } = req.body;
  try {
    const product = await prisma.product.create({
      data: { name, price: parseFloat(price) }
    });
    res.send(`Product saved with ID: ${product.id}`);
  } catch (error) {
    res.status(500).send("Error saving product");
  }
});

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
