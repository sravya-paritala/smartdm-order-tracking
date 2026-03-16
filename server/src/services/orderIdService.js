const { Order } = require('../models/Order');

const generateOrderId = async () => {
  const stamp = Date.now().toString().slice(-6);

  for (let i = 0; i < 5; i += 1) {
    const random = Math.floor(Math.random() * 900 + 100);
    const candidate = `SDM-${stamp}${random}`;

    const exists = await Order.exists({ orderId: candidate });
    if (!exists) {
      return candidate;
    }
  }

  return `SDM-${Date.now()}${Math.floor(Math.random() * 9000 + 1000)}`;
};

module.exports = { generateOrderId };