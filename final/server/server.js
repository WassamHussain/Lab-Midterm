const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const config = require('./config');
const logger = require('./middleware/logger');

const app = express();
const publicFolder = path.join(__dirname, '..', 'public');

app.use(express.json());
app.use(logger);

app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api', (req, res) => res.status(404).json({ message: 'API route not found' }));

app.use(express.static(publicFolder));
['index', 'product', 'cart', 'checkout', 'login', 'register'].forEach(page => {
  const url = page === 'index' ? '/' : '/' + page;
  app.get(url, (req, res) => res.sendFile(path.join(publicFolder, page + '.html')));
});

app.use((error, req, res, next) => {
  if (error.status === 400) {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }
  console.error(error);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

mongoose.connect(config.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(config.PORT, () => console.log(`Server running at http://localhost:${config.PORT}`));
  })
  .catch(error => {
    console.error('Could not connect to MongoDB:', error.message);
    console.error('Is MongoDB running? Expected it at', config.MONGO_URI);
    process.exit(1);
  });
