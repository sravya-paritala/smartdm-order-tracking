const express = require('express');
const { login, me, register, updateProfile } = require('../controllers/authController');
const { requireAuth } = require('../middleware/authMiddleware');
const { asyncHandler } = require('../middleware/asyncHandler');

const router = express.Router();

router.post('/register', asyncHandler(register));
router.post('/login', asyncHandler(login));
router.get('/me', requireAuth, asyncHandler(me));
router.put('/profile', requireAuth, asyncHandler(updateProfile));

module.exports = router;