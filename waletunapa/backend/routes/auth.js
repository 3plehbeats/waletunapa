const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const Admins = [];

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  Admins.push({ username, password: hashed });
  res.json({ message: 'Admin registered' });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const admin = Admins.find(a => a.username === username);
  if(!admin) return res.status(400).json({ message: 'Invalid credentials' });
  const match = await bcrypt.compare(password, admin.password);
  if(!match) return res.status(400).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ username }, 'secretkey', { expiresIn: '1h' });
  res.json({ token });
});

module.exports = router;
