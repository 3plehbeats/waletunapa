const express = require('express');
const router = express.Router();

let volunteers = [
  { name: 'Amina Bello', email: 'amina@example.com' },
  { name: 'Chinedu Okafor', email: 'chinedu@example.com' },
  { name: 'Fatima Musa', email: 'fatima@example.com' }
];

router.post('/', (req, res) => {
  volunteers.push(req.body);
  res.json({ message: 'Volunteer registered', data: req.body });
});

router.get('/', (req, res) => {
  res.json(volunteers);
});

module.exports = router;
