const express = require("express");

const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Wireless Mouse", price: 24.99, inStock: true },
  { id: 2, name: "Mechanical Keyboard", price: 89.5, inStock: true },
  { id: 3, name: "USB-C Hub", price: 39.0, inStock: false },
  { id: 4, name: "Laptop Stand", price: 29.75, inStock: true },
  { id: 5, name: "External SSD 1TB", price: 119.99, inStock: true },
];

// Serves public/index.html at http://localhost:3000/
app.use(express.static("public"));

// The one API route
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
