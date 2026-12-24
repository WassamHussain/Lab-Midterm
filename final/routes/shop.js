const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const productNotFound = require('../middleware/productNotFound');
const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find();
  res.render('index', { products });
});

router.get('/products/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return productNotFound(res);
  const product = await Product.findById(req.params.id);
  if (!product) return productNotFound(res);
  res.render('product', { product });
});

module.exports = router;
