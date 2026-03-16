const jwt = require('jsonwebtoken');
const Seller = require('../models/Seller');

const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const seller = await Seller.findById(decoded.sub).lean();

    if (!seller) {
      return res.status(401).json({ message: 'Session expired' });
    }

    req.seller = seller;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = { requireAuth };