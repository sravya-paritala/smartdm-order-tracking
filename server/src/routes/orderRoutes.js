const express = require('express');
const {
  createOrder,
  deleteOrder,
  listOrders,
  trackOrderById,
  updateOrder,
} = require('../controllers/orderController');
const { requireAuth } = require('../middleware/authMiddleware');
const { asyncHandler } = require('../middleware/asyncHandler');

const router = express.Router();

router.get('/track/:orderId', asyncHandler(trackOrderById));
router.get('/', requireAuth, asyncHandler(listOrders));
router.post('/', requireAuth, asyncHandler(createOrder));
router.put('/:id', requireAuth, asyncHandler(updateOrder));
router.delete('/:id', requireAuth, asyncHandler(deleteOrder));

module.exports = router;