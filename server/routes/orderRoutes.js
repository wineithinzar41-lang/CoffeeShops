const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const adminAuth = require('../middleware/auth');

// Public/Guest endpoints
router.post('/', orderController.placeOrder);
router.get('/my-orders', orderController.getMyOrders);

// Admin-only endpoints
router.get('/', adminAuth, orderController.getAllOrders);
router.patch('/:id/status', adminAuth, orderController.updateOrderStatus);

module.exports = router;
