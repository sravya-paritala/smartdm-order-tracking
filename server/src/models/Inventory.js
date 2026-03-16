const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Seller',
      required: true,
      index: true,
    },
    product_name: {
      type: String,
      required: true,
      trim: true,
    },
    quantity_bought: {
      type: Number,
      required: true,
      min: 1,
    },
    cost_per_unit: {
      type: Number,
      required: true,
      min: 0,
    },
    total_investment: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Inventory', inventorySchema);