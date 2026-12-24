const express = require('express');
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

module.exports = router;
