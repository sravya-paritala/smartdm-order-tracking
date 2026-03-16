const bcrypt = require('bcryptjs');
const Seller = require('../models/Seller');
const { signToken } = require('../utils/token');

const toSellerResponse = (seller) => ({
  id: seller._id,
  businessName: seller.businessName || 'My Business',
  ownerName: seller.ownerName || seller.fullName || 'Owner',
  fullName: seller.fullName || seller.ownerName || '',
  email: seller.email,
  phone: seller.phone || '',
  instagramHandle: seller.instagramHandle || '',
  businessAddress: seller.businessAddress || '',
});

const register = async (req, res) => {
  const { businessName, ownerName, email, password } = req.body;

  if (!businessName || !ownerName || !email || !password) {
    return res.status(400).json({ message: 'Please provide businessName, ownerName, email and password.' });
  }

  const existing = await Seller.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(409).json({ message: 'Email already in use.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const seller = await Seller.create({
    businessName,
    ownerName,
    fullName: ownerName,
    email: email.toLowerCase(),
    passwordHash,
  });

  const token = signToken({ sub: seller._id.toString() });

  return res.status(201).json({
    token,
    seller: toSellerResponse(seller),
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const seller = await Seller.findOne({ email: email.toLowerCase() });
  if (!seller) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const valid = await bcrypt.compare(password, seller.passwordHash);
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const token = signToken({ sub: seller._id.toString() });

  return res.json({
    token,
    seller: toSellerResponse(seller),
  });
};

const me = async (req, res) => {
  return res.json({
    seller: toSellerResponse(req.seller),
  });
};

const updateProfile = async (req, res) => {
  const allowed = {
    businessName: req.body.businessName,
    ownerName: req.body.ownerName,
    phone: req.body.phone,
    instagramHandle: req.body.instagramHandle,
    businessAddress: req.body.businessAddress,
  };

  const seller = await Seller.findById(req.seller._id);
  if (!seller) {
    return res.status(404).json({ message: 'Seller not found.' });
  }

  Object.keys(allowed).forEach((key) => {
    if (typeof allowed[key] === 'string') {
      seller[key] = allowed[key].trim();
    }
  });

  seller.fullName = seller.ownerName;

  await seller.save();

  return res.json({ seller: toSellerResponse(seller) });
};

module.exports = {
  register,
  login,
  me,
  updateProfile,
};