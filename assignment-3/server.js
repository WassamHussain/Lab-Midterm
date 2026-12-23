const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;
const publicFolder = path.join(__dirname, 'public');

app.use(express.static(publicFolder));

app.get('/', (req, res) => res.sendFile(path.join(publicFolder, 'index.html')));
app.get('/product', (req, res) => res.sendFile(path.join(publicFolder, 'product.html')));
app.get('/cart', (req, res) => res.sendFile(path.join(publicFolder, 'cart.html')));
app.get('/checkout', (req, res) => res.sendFile(path.join(publicFolder, 'checkout.html')));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
