const express = require('express');
const router = express.Router();
const path = require('path');

// Home: menampilkan halaman sederhana (public/index.html)
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', '..', 'public', 'index.html'));
});

// About
router.get('/about', (req, res) => {
  res.json({
    app: 'JomokFood',
    description: 'Online Food developed by Jomokers',
  });
});

// Contact
router.get('/contact', (req, res) => {
  res.json({
    email: 'support@jomokfood',
    phone: '+62-852-6767-6767'
  });
});

module.exports = router;
