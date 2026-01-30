const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { createOrder, getOrdersForUser, getAllOrders, payOrder } = require('../controllers/orderController');
const authenticate = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

router.post('/', authenticate, [body('totalAmount').isFloat({ gt: 0 })], createOrder);
router.get('/me', authenticate, getOrdersForUser);
router.get('/', authenticate, adminOnly, getAllOrders);
router.post('/:id/pay', authenticate, payOrder);

module.exports = router;
