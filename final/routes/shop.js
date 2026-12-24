const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const productNotFound = require('../middleware/productNotFound');
const router = express.Router();

// S = (31 mod 4) + 4 = 7 products per page, L = (31 mod 6) + 2 = 3
const PAGE_SIZE = 7;
const LOW_STOCK = 3;
const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: -1 }
};
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const category = typeof req.query.category === 'string' ? req.query.category : '';
  const sort = Object.hasOwn(SORTS, req.query.sort) ? req.query.sort : 'newest';

  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
  if (category) filter.category = category;

  const total = await Product.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  let page = Number(req.query.page);
  if (!Number.isInteger(page) || page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  const products = await Product.find(filter)
    .sort(SORTS[sort])
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE);
  const categories = await Product.distinct('category');
  const storeEmpty = (await Product.countDocuments()) === 0;

  // builds a page link that keeps the current q, category and sort
  const pageLink = n => '/?' + new URLSearchParams({ q, category, sort, page: n });

  res.render('index', {
    products, categories, storeEmpty, total, totalPages, page,
    q, category, sort, pageLink, lowStock: LOW_STOCK
  });
});

router.get('/products/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return productNotFound(res);
  const product = await Product.findById(req.params.id);
  if (!product) return productNotFound(res);
  res.render('product', { product });
});

module.exports = router;
