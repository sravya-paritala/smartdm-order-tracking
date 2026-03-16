const { Order } = require('../models/Order');
const Inventory = require('../models/Inventory');

const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const endOfDay = (date) => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

const summarizeByStatus = (orders = []) => {
  const base = { Confirmed: 0, Packed: 0, Shipped: 0, Delivered: 0 };
  orders.forEach((order) => {
    base[order.orderStatus] = (base[order.orderStatus] || 0) + 1;
  });
  return Object.entries(base).map(([label, value]) => ({ label, value }));
};

const build7DayOrderTrend = (orders = []) => {
  const now = new Date();
  const map = new Map();

  for (let i = 6; i >= 0; i -= 1) {
    const dt = new Date(now);
    dt.setDate(now.getDate() - i);
    const key = `${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`;
    map.set(key, {
      label: dt.toLocaleDateString('en-US', { weekday: 'short' }),
      orders: 0,
    });
  }

  orders.forEach((order) => {
    const dt = new Date(order.createdAt);
    const key = `${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`;
    if (map.has(key)) {
      map.get(key).orders += 1;
    }
  });

  return Array.from(map.values());
};

const buildMonthlyTrend = (rows = []) => {
  const now = new Date();
  const map = new Map();

  for (let i = 5; i >= 0; i -= 1) {
    const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${dt.getFullYear()}-${dt.getMonth() + 1}`;
    map.set(key, {
      label: dt.toLocaleDateString('en-US', { month: 'short' }),
      value: 0,
    });
  }

  rows.forEach((item) => {
    const key = `${item._id.y}-${item._id.m}`;
    if (map.has(key)) {
      map.get(key).value = Number(item.total.toFixed(2));
    }
  });

  return Array.from(map.values());
};

const normalize = (value) => String(value || '').toLowerCase().trim();

const buildSalesForecast = (monthlySalesTrend = []) => {
  const points = monthlySalesTrend.filter((item) => Number(item.value || 0) >= 0);
  const n = points.length;

  if (n < 2) {
    return {
      model: 'Linear Regression',
      basedOnMonths: n,
      predictionMonth: null,
      predictedSales: 0,
      trend: 'Insufficient data',
      confidence: 'Low',
      note: 'Add at least 2 months of order data for ML forecasting.',
    };
  }

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;

  points.forEach((point, index) => {
    const x = index;
    const y = Number(point.value || 0);
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumX2 += x * x;
  });

  const denominator = n * sumX2 - sumX * sumX;
  const slope = denominator === 0 ? 0 : (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;
  const rawPrediction = slope * n + intercept;
  const predictedSales = Number(Math.max(rawPrediction, 0).toFixed(2));

  const avgSales = sumY / n;
  const errorProxy = avgSales > 0 ? Math.min(Math.abs(slope) / avgSales, 1) : 1;
  const confidence = n >= 5 && errorProxy < 0.4 ? 'Medium' : 'Low';
  const trend = slope > 0.01 ? 'Upward' : slope < -0.01 ? 'Downward' : 'Stable';

  const predictionDate = new Date();
  predictionDate.setMonth(predictionDate.getMonth() + 1, 1);

  return {
    model: 'Linear Regression',
    basedOnMonths: n,
    predictionMonth: predictionDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    predictedSales,
    trend,
    confidence,
    note: 'Simple ML estimate using monthly sales history.',
  };
};

const getDashboard = async (req, res) => {
  const now = new Date();
  const todayStart = startOfDay(now);
  const todayEnd = endOfDay(now);

  const [todaysOrders, deliveredOrders, pendingPayments, todayRevenueAgg, recentOrders, allOrders] = await Promise.all([
    Order.countDocuments({ sellerId: req.seller._id, createdAt: { $gte: todayStart, $lte: todayEnd } }),
    Order.countDocuments({ sellerId: req.seller._id, orderStatus: 'Delivered' }),
    Order.aggregate([
      { $match: { sellerId: req.seller._id, paymentStatus: 'Pending' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]),
    Order.aggregate([
      {
        $match: {
          sellerId: req.seller._id,
          paymentStatus: 'Paid',
          createdAt: { $gte: todayStart, $lte: todayEnd },
        },
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]),
    Order.find({ sellerId: req.seller._id }).sort({ createdAt: -1 }).limit(5),
    Order.find({ sellerId: req.seller._id }).select('orderStatus createdAt').lean(),
  ]);

  return res.json({
    metrics: {
      todaysOrders,
      deliveredOrders,
      pendingPaymentsAmount: Number((pendingPayments[0]?.total || 0).toFixed(2)),
      todaysRevenue: Number((todayRevenueAgg[0]?.total || 0).toFixed(2)),
    },
    visuals: {
      orderStatusBreakdown: summarizeByStatus(allOrders),
      orderTrend: build7DayOrderTrend(allOrders),
    },
    recentOrders,
  });
};

const getRevenue = async (req, res) => {
  const now = new Date();
  const sixMonthStart = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [orders, inventoryRows, monthlyRows] = await Promise.all([
    Order.find({ sellerId: req.seller._id }).sort({ createdAt: -1 }).lean(),
    Inventory.find({ sellerId: req.seller._id }).sort({ createdAt: -1 }).lean(),
    Order.aggregate([
      {
        $match: {
          sellerId: req.seller._id,
          $or: [{ paymentStatus: 'Paid' }, { orderStatus: 'Delivered' }],
          createdAt: { $gte: sixMonthStart },
        },
      },
      {
        $group: {
          _id: {
            y: { $year: '$createdAt' },
            m: { $month: '$createdAt' },
          },
          total: { $sum: '$totalAmount' },
        },
      },
      { $sort: { '_id.y': 1, '_id.m': 1 } },
    ]),
  ]);

  const inventoryByName = new Map();
  inventoryRows.forEach((item) => {
    inventoryByName.set(normalize(item.product_name), item);
  });

  const salesEligibleOrders = orders.filter(
    (order) => order.paymentStatus === 'Paid' || order.orderStatus === 'Delivered'
  );

  const investmentBreakdown = inventoryRows.map((item) => ({
    _id: item._id,
    product_name: item.product_name,
    quantity_bought: Number(item.quantity_bought || 0),
    cost_per_unit: Number(item.cost_per_unit || 0),
    total_investment: Number(item.total_investment || 0),
  }));

  const orderSalesBreakdown = salesEligibleOrders.map((order) => ({
    orderId: order.orderId,
    product_name: order.inventory_product_name || order.productName,
    quantity: Number(order.quantity || 0),
    sales: Number(order.totalAmount || 0),
    paymentStatus: order.paymentStatus,
    orderStatus: order.orderStatus,
  }));

  const soldQuantityByProduct = {};
  salesEligibleOrders.forEach((order) => {
    const key = normalize(order.inventory_product_name || order.productName);
    soldQuantityByProduct[key] = (soldQuantityByProduct[key] || 0) + Number(order.quantity || 0);
  });

  const totalInvestment = investmentBreakdown.reduce((sum, item) => sum + item.total_investment, 0);
  const totalSales = orderSalesBreakdown.reduce((sum, item) => sum + item.sales, 0);

  const totalCostOfSoldItems = salesEligibleOrders.reduce((sum, order) => {
    const key = normalize(order.inventory_product_name || order.productName);
    const inv = inventoryByName.get(key);

    if (inv) {
      return sum + Number(order.quantity || 0) * Number(inv.cost_per_unit || 0);
    }

    return sum + Number(order.total_cost || 0);
  }, 0);

  const netProfit = totalSales - totalCostOfSoldItems;

  const pendingPayments = orders
    .filter((order) => order.paymentStatus === 'Pending')
    .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

  const paidPayments = orders
    .filter((order) => order.paymentStatus === 'Paid')
    .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

  const remainingItems = inventoryRows.map((inv) => {
    const key = normalize(inv.product_name);
    const sold = Number(soldQuantityByProduct[key] || 0);
    const bought = Number(inv.quantity_bought || 0);
    const remaining = Math.max(bought - sold, 0);
    const remainingValue = remaining * Number(inv.cost_per_unit || 0);

    return {
      _id: inv._id,
      product_name: inv.product_name,
      bought_quantity: bought,
      sold_quantity: sold,
      remaining_quantity: remaining,
      remaining_stock_value: Number(remainingValue.toFixed(2)),
      cost_per_unit: Number(inv.cost_per_unit || 0),
    };
  });

  const remainingStockValue = remainingItems.reduce((sum, item) => sum + item.remaining_stock_value, 0);

  const recoveredPercent = totalInvestment > 0 ? Math.min((paidPayments / totalInvestment) * 100, 100) : 0;

  const paymentDoughnut = {
    paid: Number(paidPayments.toFixed(2)),
    pending: Number(pendingPayments.toFixed(2)),
  };

  const statusMap = {};
  orders.forEach((order) => {
    const label = order.orderStatus || 'Unknown';
    statusMap[label] = (statusMap[label] || 0) + 1;
  });

  let bestSellingProduct = null;
  Object.keys(soldQuantityByProduct).forEach((key) => {
    const quantity = soldQuantityByProduct[key];
    if (!bestSellingProduct || quantity > bestSellingProduct.sold_quantity) {
      const inv = inventoryByName.get(key);
      bestSellingProduct = {
        product_name: inv?.product_name || key,
        sold_quantity: quantity,
      };
    }
  });

  const monthlySalesTrend = buildMonthlyTrend(monthlyRows);
  const mlForecast = buildSalesForecast(monthlySalesTrend);

  return res.json({
    totalInvestment: Number(totalInvestment.toFixed(2)),
    totalSales: Number(totalSales.toFixed(2)),
    totalCostOfSoldItems: Number(totalCostOfSoldItems.toFixed(2)),
    netProfit: Number(netProfit.toFixed(2)),
    pendingPayments: Number(pendingPayments.toFixed(2)),
    remainingStockValue: Number(remainingStockValue.toFixed(2)),
    recoveredPercent: Number(recoveredPercent.toFixed(2)),
    monthlySalesTrend,
    mlForecast,
    paymentDoughnut,
    orderStatusSummary: Object.entries(statusMap).map(([label, value]) => ({ label, value })),
    bestSellingProduct,
    investmentBreakdown,
    orderSalesBreakdown,
    remainingItems,
  });
};

const listInventory = async (req, res) => {
  const items = await Inventory.find({ sellerId: req.seller._id }).sort({ createdAt: -1 }).lean();
  return res.json(items);
};

const addInventory = async (req, res) => {
  const quantity = Number(req.body.quantity_bought || 0);
  const costPerUnit = Number(req.body.cost_per_unit || 0);

  if (!req.body.product_name || quantity <= 0 || costPerUnit < 0) {
    return res.status(400).json({ message: 'product_name, quantity_bought and cost_per_unit are required.' });
  }

  const totalInvestment = Number((quantity * costPerUnit).toFixed(2));

  const item = await Inventory.create({
    sellerId: req.seller._id,
    product_name: req.body.product_name,
    quantity_bought: quantity,
    cost_per_unit: costPerUnit,
    total_investment: totalInvestment,
  });

  return res.status(201).json(item);
};

const deleteInventory = async (req, res) => {
  const deleted = await Inventory.findOneAndDelete({ _id: req.params.id, sellerId: req.seller._id });

  if (!deleted) {
    return res.status(404).json({ message: 'Inventory item not found.' });
  }

  return res.status(204).send();
};

module.exports = {
  getDashboard,
  getRevenue,
  listInventory,
  addInventory,
  deleteInventory,
};
