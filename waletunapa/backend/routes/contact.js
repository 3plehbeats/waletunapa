const express = require('express');
const router = express.Router();

let contacts = [
  { name: 'Emeka Nwosu', message: 'Keep up the good work!' },
  { name: 'Ngozi Chukwu', message: 'I want to volunteer for local campaigns.' }
];

router.post('/', (req, res) => {
  contacts.push(req.body);
  res.json({ message: 'Contact submitted', data: req.body });
});

router.get('/', (req, res) => {
  res.json(contacts);
});

module.exports = router;
