const express = require('express');
const {
  addInventory,
  deleteInventory,
  getDashboard,
  getRevenue,
  listInventory,
} = require('../controllers/analyticsController');
const { requireAuth } = require('../middleware/authMiddleware');
const { asyncHandler } = require('../middleware/asyncHandler');

const router = express.Router();

router.get('/dashboard', requireAuth, asyncHandler(getDashboard));
router.get('/revenue', requireAuth, asyncHandler(getRevenue));
router.get('/inventory', requireAuth, asyncHandler(listInventory));
router.post('/inventory', requireAuth, asyncHandler(addInventory));
router.delete('/inventory/:id', requireAuth, asyncHandler(deleteInventory));

module.exports = router;