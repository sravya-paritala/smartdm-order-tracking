import React, { useCallback, useMemo, useState } from 'react';
import { Platform, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { Circle, G, Polyline } from 'react-native-svg';
import { api } from '../../api/client';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { StatCard } from '../../components/StatCard';
import { palette, radius, spacing } from '../../theme/tokens';
import { currency } from '../../utils/formatters';

const baseInventory = {
  product_name: '',
  quantity_bought: '',
  cost_per_unit: '',
};

const ExpandableCard = ({ title, value, open, onToggle, children }) => (
  <View style={styles.expandCard}>
    <TouchableOpacity onPress={onToggle} style={styles.expandHeader}>
      <View style={{ flex: 1 }}>
        <Text style={styles.expandTitle}>{title}</Text>
        <Text style={styles.expandValue}>{value}</Text>
      </View>
      <Text style={styles.expandAction}>{open ? 'Hide' : 'View'}</Text>
    </TouchableOpacity>
    {open && <View style={styles.expandBody}>{children}</View>}
  </View>
);

const DoughnutChart = ({ paid = 0, pending = 0 }) => {
  const total = Math.max(paid + pending, 1);
  const radiusVal = 36;
  const circumference = 2 * Math.PI * radiusVal;
  const paidPct = paid / total;

  return (
    <View style={styles.doughnutWrap}>
      <Svg width={96} height={96}>
        <G rotation="-90" origin="48,48">
          <Circle cx="48" cy="48" r={radiusVal} stroke="#F0D5CF" strokeWidth="14" fill="none" />
          <Circle
            cx="48"
            cy="48"
            r={radiusVal}
            stroke="#2A9D8F"
            strokeWidth="14"
            fill="none"
            strokeDasharray={`${circumference * paidPct} ${circumference}`}
          />
        </G>
      </Svg>
      <Text style={styles.doughnutCenter}>{Math.round(paidPct * 100)}%</Text>
    </View>
  );
};

const LineTrendChart = ({ data = [] }) => {
  const width = 300;
  const height = 120;
  const maxVal = Math.max(...data.map((x) => x.value), 1);

  const points = data
    .map((item, index) => {
      const x = data.length > 1 ? (index / (data.length - 1)) * width : width / 2;
      const y = height - (item.value / maxVal) * height;
      return `${x},${Math.max(6, y)}`;
    })
    .join(' ');

  return (
    <View>
      <Svg width={width} height={height + 8}>
        <Polyline points={points} fill="none" stroke="#B78BE8" strokeWidth="3" />
      </Svg>
      <View style={styles.monthLabelsRow}>
        {data.map((item) => (
          <Text key={item.label} style={styles.monthLabel}>
            {item.label}
          </Text>
        ))}
      </View>
    </View>
  );
};

export const RevenueScreen = () => {
  const [data, setData] = useState({
    totalInvestment: 0,
    totalSales: 0,
    totalCostOfSoldItems: 0,
    netProfit: 0,
    pendingPayments: 0,
    remainingStockValue: 0,
    recoveredPercent: 0,
    monthlySalesTrend: [],
    paymentDoughnut: { paid: 0, pending: 0 },
    investmentBreakdown: [],
    orderSalesBreakdown: [],
    remainingItems: [],
    bestSellingProduct: null,
    mlForecast: null,
  });

  const [refreshing, setRefreshing] = useState(false);
  const [inventoryForm, setInventoryForm] = useState(baseInventory);
  const [savingInventory, setSavingInventory] = useState(false);
  const [expanded, setExpanded] = useState({
    investment: true,
    sales: true,
    profit: false,
    remaining: true,
  });

  const toggle = (key) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const load = async (isRefresh = false) => {
    setRefreshing(isRefresh);
    try {
      const response = await api.get('/analytics/revenue');
      setData(response.data);
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const patch = (key, value) => setInventoryForm((prev) => ({ ...prev, [key]: value }));

  const computedInvestment = useMemo(() => {
    const qty = Number(inventoryForm.quantity_bought || 0);
    const cpu = Number(inventoryForm.cost_per_unit || 0);
    return qty * cpu;
  }, [inventoryForm.quantity_bought, inventoryForm.cost_per_unit]);

  const addInventory = async () => {
    setSavingInventory(true);
    try {
      await api.post('/analytics/inventory', {
        product_name: inventoryForm.product_name,
        quantity_bought: Number(inventoryForm.quantity_bought || 0),
        cost_per_unit: Number(inventoryForm.cost_per_unit || 0),
      });
      setInventoryForm(baseInventory);
      load();
    } finally {
      setSavingInventory(false);
    }
  };

  const removeInventory = async (id) => {
    const confirmed = Platform.OS === 'web' ? window.confirm('Delete inventory item?') : true;
    if (!confirmed) return;

    await api.delete(`/analytics/inventory/${id}`);
    load();
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} />}
    >
      <Text style={styles.heading}>Business Progress Dashboard</Text>
      <Text style={styles.sub}>Simple and clear breakdown for final year project demo.</Text>

      <ExpandableCard
        title="Total Investment"
        value={currency(data.totalInvestment)}
        open={expanded.investment}
        onToggle={() => toggle('investment')}
      >
        {data.investmentBreakdown.map((item, idx) => (
          <Text key={`${item.product_name}-${idx}`} style={styles.detailText}>
            {item.product_name} -> {item.quantity_bought} quantity x {currency(item.cost_per_unit)} cost per unit ={' '}
            {currency(item.total_investment)}
          </Text>
        ))}
        {!data.investmentBreakdown.length && <Text style={styles.detailText}>No inventory investments yet.</Text>}
      </ExpandableCard>

      <ExpandableCard
        title="Total Sales (Paid or Delivered)"
        value={currency(data.totalSales)}
        open={expanded.sales}
        onToggle={() => toggle('sales')}
      >
        {data.orderSalesBreakdown.map((item) => (
          <Text key={item.orderId} style={styles.detailText}>
            Order {item.orderId} -> {item.quantity} {item.product_name} -> {currency(item.sales)}
          </Text>
        ))}
        {!data.orderSalesBreakdown.length && <Text style={styles.detailText}>No eligible sales orders yet.</Text>}
      </ExpandableCard>

      <ExpandableCard
        title="Net Profit"
        value={currency(data.netProfit)}
        open={expanded.profit}
        onToggle={() => toggle('profit')}
      >
        <Text style={styles.detailText}>Profit = Total Sales - Cost of Sold Items</Text>
        <Text style={styles.detailText}>Cost of Sold Items: {currency(data.totalCostOfSoldItems)}</Text>
        <Text style={styles.detailText}>Pending Payments: {currency(data.pendingPayments)}</Text>
      </ExpandableCard>

      <ExpandableCard
        title="Remaining Stock Value"
        value={currency(data.remainingStockValue)}
        open={expanded.remaining}
        onToggle={() => toggle('remaining')}
      >
        {data.remainingItems.map((item, idx) => (
          <Text key={`${item.product_name}-${idx}`} style={styles.detailText}>
            {item.product_name} -> bought {item.bought_quantity}, sold {item.sold_quantity}, remaining {item.remaining_quantity} ({currency(item.remaining_stock_value)})
          </Text>
        ))}
        {!data.remainingItems.length && <Text style={styles.detailText}>No remaining stock data yet.</Text>}
      </ExpandableCard>

      <View style={styles.gridRow}>
        <StatCard title="Pending Payments" value={currency(data.pendingPayments)} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Monthly Sales Trend</Text>
        <LineTrendChart data={data.monthlySalesTrend} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>AI/ML Sales Forecast</Text>
        {data.mlForecast ? (
          <>
            <Text style={styles.meta}>Model: {data.mlForecast.model}</Text>
            <Text style={styles.meta}>Based on: {data.mlForecast.basedOnMonths} months</Text>
            <Text style={styles.meta}>
              Predicted Sales ({data.mlForecast.predictionMonth || 'Next Month'}): {currency(data.mlForecast.predictedSales || 0)}
            </Text>
            <Text style={styles.meta}>Trend: {data.mlForecast.trend}</Text>
            <Text style={styles.meta}>Confidence: {data.mlForecast.confidence}</Text>
            <Text style={styles.meta}>{data.mlForecast.note}</Text>
          </>
        ) : (
          <Text style={styles.meta}>Forecast will appear once monthly data is available.</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Paid vs Pending Payments</Text>
        <View style={styles.paymentRow}>
          <DoughnutChart paid={data.paymentDoughnut.paid} pending={data.paymentDoughnut.pending} />
          <View style={{ marginLeft: spacing.md }}>
            <Text style={styles.meta}>Paid: {currency(data.paymentDoughnut.paid)}</Text>
            <Text style={styles.meta}>Pending: {currency(data.paymentDoughnut.pending)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Investment Recovered</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.max(Math.min(data.recoveredPercent, 100), 0)}%` }]} />
        </View>
        <Text style={styles.meta}>{data.recoveredPercent}% recovered</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Best Selling Product</Text>
        {data.bestSellingProduct ? (
          <Text style={styles.meta}>
            {data.bestSellingProduct.product_name} -> sold {data.bestSellingProduct.sold_quantity} units
          </Text>
        ) : (
          <Text style={styles.meta}>No product sales yet.</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Add Inventory</Text>
        <InputField label="Product Name" value={inventoryForm.product_name} onChangeText={(v) => patch('product_name', v)} />
        <InputField
          label="Total Quantity Bought"
          value={inventoryForm.quantity_bought}
          onChangeText={(v) => patch('quantity_bought', v)}
          keyboardType="numeric"
        />
        <InputField
          label="Cost Per Unit"
          value={inventoryForm.cost_per_unit}
          onChangeText={(v) => patch('cost_per_unit', v)}
          keyboardType="numeric"
        />
        <Text style={styles.meta}>Total Investment: {currency(computedInvestment)}</Text>
        <PrimaryButton title="Save Inventory" onPress={addInventory} loading={savingInventory} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Inventory List</Text>
        {data.investmentBreakdown.map((item, idx) => (
          <View key={`${item.product_name}-list-${idx}`} style={styles.inventoryRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.invName}>{item.product_name}</Text>
              <Text style={styles.meta}>
                Bought: {item.quantity_bought} | CPU: {currency(item.cost_per_unit)}
              </Text>
            </View>
            <TouchableOpacity onPress={() => removeInventory(data.investmentBreakdown[idx]?._id || '')}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.bg },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  heading: { color: palette.text, fontSize: 26, fontWeight: '900' },
  sub: { color: palette.muted, marginTop: 4, marginBottom: spacing.md },
  gridRow: { marginBottom: spacing.md },
  card: {
    backgroundColor: palette.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  expandCard: {
    backgroundColor: palette.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  expandHeader: { flexDirection: 'row', alignItems: 'center', padding: spacing.md },
  expandTitle: { color: palette.text, fontWeight: '800', fontSize: 15 },
  expandValue: { color: palette.primary, fontWeight: '900', fontSize: 20, marginTop: 4 },
  expandAction: { color: palette.muted, fontWeight: '700' },
  expandBody: { borderTopWidth: 1, borderTopColor: palette.border, padding: spacing.md, paddingTop: spacing.sm },
  detailText: { color: palette.muted, fontWeight: '700', marginBottom: 6, lineHeight: 20 },
  cardTitle: { color: palette.text, fontWeight: '800', fontSize: 16, marginBottom: spacing.sm },
  paymentRow: { flexDirection: 'row', alignItems: 'center' },
  doughnutWrap: { width: 96, height: 96, alignItems: 'center', justifyContent: 'center' },
  doughnutCenter: { position: 'absolute', color: palette.text, fontWeight: '800' },
  meta: { color: palette.muted, fontWeight: '700', marginTop: 4 },
  progressTrack: {
    height: 12,
    borderRadius: 99,
    backgroundColor: '#EDF1F8',
    overflow: 'hidden',
    marginVertical: spacing.sm,
  },
  progressFill: { height: '100%', backgroundColor: '#2A9D8F' },
  inventoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EFF2F8',
  },
  invName: { color: palette.text, fontWeight: '800' },
  deleteText: { color: '#C52A1A', fontWeight: '700' },
  monthLabelsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  monthLabel: { color: palette.muted, fontSize: 11, fontWeight: '700' },
});
