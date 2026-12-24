const express = require('express');
const mongoose = require('mongoose');
const productNotFound = require('../middleware/productNotFound');
const requireAdmin = require('../middleware/requireAdmin');
const Product = require('../models/Product');
const router = express.Router();

// login page is public
router.get('/login', (req, res) => res.render('admin/login', { error: null }));

router.post('/login', (req, res, next) => {
  const password = req.body?.password;
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render('admin/login', { error: 'Wrong password' });
  }
  req.session.regenerate(err => {
    if (err) return next(err);
    req.session.isAdmin = true;
    res.redirect('/admin/products');
  });
});

// every route below this line needs a logged-in admin
router.use(requireAdmin);

router.post('/logout', (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/admin/login');
  });
});

router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('admin/list', { products });
});

// only take the fields we expect from the form (blank stays blank so validation can report it)
function readForm(body = {}) {
  const { name = '', price = '', category = '', image = '', description = '', stock = '' } = body;
  return { name, price, category, image, description, stock };
}

function showForm(res, { status = 200, product, action, heading, errors = [] }) {
  res.status(status).render('admin/form', {
    product, action, heading, errors, categories: Product.CATEGORIES
  });
}

const isFormError = err => err.name === 'ValidationError' || err.name === 'CastError';
const messagesOf = err => err.errors ? Object.values(err.errors).map(e => e.message) : [err.message];

router.get('/products/new', (req, res) => {
  showForm(res, { product: { stock: 10 }, action: '/admin/products', heading: 'Add product' });
});

router.post('/products', async (req, res) => {
  const data = readForm(req.body);
  try {
    await Product.create(data);
  } catch (err) {
    if (!isFormError(err)) throw err;
    return showForm(res, { status: 422, product: data, action: '/admin/products', heading: 'Add product', errors: messagesOf(err) });
  }
  req.flash('success', 'Product created');
  res.redirect('/admin/products');
});

// invalid IDs show the 404 page instead of a Mongoose error
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return productNotFound(res);
  next();
});

router.get('/products/:id/edit', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return productNotFound(res);
  showForm(res, { product, action: `/admin/products/${product._id}`, heading: 'Edit product' });
});

router.post('/products/:id', async (req, res) => {
  const data = readForm(req.body);
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, data, { runValidators: true });
    if (!product) return productNotFound(res);
  } catch (err) {
    if (!isFormError(err)) throw err;
    // an update stops at the first cast error, so validate the whole form to list every message
    const full = await new Product(data).validate().then(() => err, e => e);
    return showForm(res, { status: 422, product: data, action: `/admin/products/${req.params.id}`, heading: 'Edit product', errors: messagesOf(full) });
  }
  req.flash('success', 'Product updated');
  res.redirect('/admin/products');
});

router.post('/products/:id/delete', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return productNotFound(res);
  req.flash('success', 'Product deleted');
  res.redirect('/admin/products');
});

module.exports = router;
