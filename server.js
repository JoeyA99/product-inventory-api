const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [];

// CREATE
app.post('/products', (req, res) => {
  const { name, price, quantity } = req.body;
  const newProduct = { id: products.length + 1, name, price, quantity };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// READ ALL
app.get('/products', (req, res) => {
  res.json(products);
});

// READ ONE
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// UPDATE
app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const { name, price, quantity } = req.body;
  product.name = name;
  product.price = price;
  product.quantity = quantity;
  res.json(product);
});

// DELETE
app.delete('/products/:id', (req, res) => {
  products = products.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: 'Product removed successfully' });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
