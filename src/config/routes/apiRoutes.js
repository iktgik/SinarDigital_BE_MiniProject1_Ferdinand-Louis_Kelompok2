const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');
const { validateOrder } = require('../middlewares/validator');

// GET list produk (minimal 1 route)
router.get('/products', apiController.getProducts);

// GET orders
router.get('/orders', apiController.getOrders);

// POST create order (form akan mengirim ke sini)
router.post('/orders', validateOrder, apiController.createOrder);

module.exports = router;