const { Order } = require('../models/Order');
const { generateOrderId } = require('../services/orderIdService');

const toNumber = (value, fallback = 0) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
};

const STATUS_ORDER = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];

const statusFieldMap = {
  Confirmed: 'confirmedAt',
  Packed: 'packedAt',
  Shipped: 'shippedAt',
  Delivered: 'deliveredAt',
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const computeTotals = ({ quantity, price, purchase_price }) => {
  const qty = toNumber(quantity);
  const selling = toNumber(price);
  const purchase = toNumber(purchase_price);

  const totalAmount = Number((qty * selling).toFixed(2));
  const total_cost = Number((qty * purchase).toFixed(2));
  const profit = Number((totalAmount - total_cost).toFixed(2));

  return { totalAmount, total_cost, profit };
};

const applyStatusDates = (order, targetStatus, eventDate = new Date()) => {
  const statusIndex = Math.max(STATUS_ORDER.indexOf(targetStatus), 0);
  order.statusDates = order.statusDates || {};

  for (let i = 0; i <= statusIndex; i += 1) {
    const field = statusFieldMap[STATUS_ORDER[i]];
    if (!order.statusDates[field]) {
      order.statusDates[field] = eventDate;
    }
  }
};

const mapOrderPayload = (body = {}) => {
  const quantity = toNumber(body.quantity, 0);
  const price = toNumber(body.price, 0);
  const purchase_price = toNumber(body.purchase_price, 0);
  const normalizedInventoryProduct = String(body.inventory_product_name || body.productName || '').trim();

  return {
    customerName: body.customerName,
    phone: body.phone,
    instagramUsername: body.instagramUsername,
    address: body.address,
    productName: body.productName,
    inventory_product_name: normalizedInventoryProduct,
    quantity,
    price,
    purchase_price,
    ...computeTotals({ quantity, price, purchase_price }),
    paymentStatus: body.paymentStatus,
    orderStatus: body.orderStatus,
    courierTrackingId: body.courierTrackingId || '',
    courierPartner: body.courierPartner || '',
    expectedDeliveryDate: body.expectedDeliveryDate || null,
    orderNotes: body.orderNotes || '',
  };
};

const createOrder = async (req, res) => {
  const payload = mapOrderPayload(req.body);

  if (
    !payload.customerName ||
    !payload.phone ||
    !payload.instagramUsername ||
    !payload.address ||
    !payload.productName ||
    payload.quantity < 1
  ) {
    return res.status(400).json({ message: 'Missing or invalid required order fields.' });
  }

  const order = new Order({
    ...payload,
    orderId: await generateOrderId(),
    sellerId: req.seller._id,
  });

  applyStatusDates(order, order.orderStatus || 'Confirmed', new Date());

  await order.save();
  return res.status(201).json(order);
};

const listOrders = async (req, res) => {
  const orders = await Order.find({ sellerId: req.seller._id }).sort({ createdAt: -1 });
  return res.json(orders);
};

const updateOrder = async (req, res) => {
  const order = await Order.findOne({
    _id: req.params.id,
    sellerId: req.seller._id,
  });

  if (!order) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  const previousStatus = order.orderStatus;
  const payload = mapOrderPayload(req.body);

  order.customerName = payload.customerName ?? order.customerName;
  order.phone = payload.phone ?? order.phone;
  order.instagramUsername = payload.instagramUsername ?? order.instagramUsername;
  order.address = payload.address ?? order.address;
  order.productName = payload.productName ?? order.productName;
  order.inventory_product_name = payload.inventory_product_name || order.inventory_product_name || order.productName;
  order.quantity = payload.quantity > 0 ? payload.quantity : order.quantity;
  order.price = payload.price >= 0 ? payload.price : order.price;
  order.purchase_price = payload.purchase_price >= 0 ? payload.purchase_price : order.purchase_price;

  const totals = computeTotals(order);
  order.totalAmount = totals.totalAmount;
  order.total_cost = totals.total_cost;
  order.profit = totals.profit;

  order.paymentStatus = payload.paymentStatus || order.paymentStatus;
  order.orderStatus = payload.orderStatus || order.orderStatus;
  order.courierTrackingId = payload.courierTrackingId ?? order.courierTrackingId;
  order.courierPartner = payload.courierPartner ?? order.courierPartner;
  order.expectedDeliveryDate = payload.expectedDeliveryDate ?? order.expectedDeliveryDate;
  order.orderNotes = payload.orderNotes ?? order.orderNotes;

  if (order.orderStatus !== previousStatus) {
    applyStatusDates(order, order.orderStatus, new Date());
  }

  await order.save();
  return res.json(order);
};

const deleteOrder = async (req, res) => {
  const order = await Order.findOneAndDelete({
    _id: req.params.id,
    sellerId: req.seller._id,
  });

  if (!order) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  return res.status(204).send();
};

const buildTimeline = (order) => {
  const currentIndex = Math.max(STATUS_ORDER.indexOf(order.orderStatus), 0);
  const dates = order.statusDates || {};

  return STATUS_ORDER.map((stage, index) => {
    const field = statusFieldMap[stage];
    let stageDate = dates[field] || null;

    if (!stageDate && index === 0) {
      stageDate = order.createdAt;
    }

    if (!stageDate && index === currentIndex) {
      stageDate = order.updatedAt;
    }

    return {
      stage,
      completed: index <= currentIndex,
      current: index === currentIndex,
      date: stageDate,
    };
  });
};

const trackOrderById = async (req, res) => {
  const inputOrderId = String(req.params.orderId || '').trim();
  const safePattern = `^${escapeRegex(inputOrderId)}$`;

  const order = await Order.findOne({
    $or: [
      { orderId: { $regex: safePattern, $options: 'i' } },
      { courierTrackingId: { $regex: safePattern, $options: 'i' } },
    ],
  }).lean();

  if (!order) {
    return res.status(404).json({ message: 'Order not found. Please check your Order ID.' });
  }

  return res.json({
    orderId: order.orderId,
    customerName: order.customerName,
    productName: order.productName,
    quantity: order.quantity,
    orderStatus: order.orderStatus,
    paymentStatus: order.paymentStatus,
    timeline: buildTimeline(order),
    updatedAt: order.updatedAt,
  });
};

module.exports = {
  createOrder,
  listOrders,
  updateOrder,
  deleteOrder,
  trackOrderById,
};