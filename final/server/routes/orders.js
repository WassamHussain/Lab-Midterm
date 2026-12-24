const express = require('express');
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { items, customer } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'The cart is empty' });
  }
  if (!customer || !customer.name || !customer.email || !customer.phone || !customer.address) {
    return res.status(400).json({ message: 'Customer name, email, phone and address are required' });
  }

  const lines = [];
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.productId) || !Number.isInteger(item.qty) || item.qty < 1) {
      return res.status(400).json({ message: 'Each item needs a valid productId and a quantity of 1 or more' });
    }
    const product = await Product.findById(item.productId);
    if (!product) {
      return res.status(404).json({ message: `Product not found: ${item.productId}` });
    }
    lines.push({ product: product._id, name: product.name, price: product.price, qty: item.qty });
  }

  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const order = await Order.create({
    user: req.user.id,
    items: lines,
    total: Math.round(total * 100) / 100,
    customer
  });

  res.status(201).json(order);
});

router.get('/', auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.status(200).json(orders);
});

module.exports = router;
