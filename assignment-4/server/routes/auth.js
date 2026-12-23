const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');

const router = express.Router();
const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Enter a valid email address' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashedPassword });
  res.status(201).json({ message: 'Account created. Please log in.' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  const passwordIsRight = user && await bcrypt.compare(password, user.password);
  if (!passwordIsRight) {
    return res.status(401).json({ message: 'Wrong email or password' });
  }

  const token = jwt.sign({ id: user._id, name: user.name }, config.JWT_SECRET, { expiresIn: '2h' });
  res.status(200).json({ token, user: { id: user._id, name: user.name, email: user.email } });
});

module.exports = router;
