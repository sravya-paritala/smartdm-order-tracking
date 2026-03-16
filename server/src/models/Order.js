const mongoose = require('mongoose');

const ORDER_STATUS = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];
const PAYMENT_STATUS = ['Pending', 'Paid'];

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Seller',
      required: true,
      index: true,
    },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    instagramUsername: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    productName: { type: String, required: true, trim: true },
    inventory_product_name: { type: String, trim: true, default: '' },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    purchase_price: { type: Number, default: 0, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    total_cost: { type: Number, default: 0, min: 0 },
    profit: { type: Number, default: 0 },
    paymentStatus: {
      type: String,
      enum: PAYMENT_STATUS,
      default: 'Pending',
    },
    orderStatus: {
      type: String,
      enum: ORDER_STATUS,
      default: 'Confirmed',
    },
    statusDates: {
      confirmedAt: { type: Date, default: null },
      packedAt: { type: Date, default: null },
      shippedAt: { type: Date, default: null },
      deliveredAt: { type: Date, default: null },
    },
    courierTrackingId: {
      type: String,
      trim: true,
      default: '',
    },
    courierPartner: {
      type: String,
      trim: true,
      default: '',
    },
    expectedDeliveryDate: {
      type: Date,
      default: null,
    },
    orderNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = {
  Order: mongoose.model('Order', orderSchema),
  ORDER_STATUS,
  PAYMENT_STATUS,
};