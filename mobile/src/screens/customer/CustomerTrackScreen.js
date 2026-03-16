import React, { useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { StatusChip } from '../../components/StatusChip';
import { api } from '../../api/client';
import { palette, radius, spacing } from '../../theme/tokens';

const STAGES = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];

const formatDate = (value) => {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' });
};

export const CustomerTrackScreen = ({ navigation }) => {
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const lookup = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get(`/orders/track/${orderId.trim()}`);
      setResult(response.data);
    } catch (err) {
      setResult(null);
      setError('Order not found. Please check your Order ID.');
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = useMemo(() => {
    if (!result?.timeline?.length) return 0;
    const currentIndex = result.timeline.findIndex((item) => item.current);
    if (currentIndex < 0) return 0;
    return ((currentIndex + 1) / STAGES.length) * 100;
  }, [result]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Track Your Order</Text>
      <Text style={styles.sub}>Enter your Order ID or courier tracking ID to check delivery progress.</Text>

      <InputField label="Order ID / Tracking ID" value={orderId} onChangeText={setOrderId} autoCapitalize="characters" />
      <PrimaryButton title="Check Status" onPress={lookup} loading={loading} />

      {loading && <ActivityIndicator style={{ marginTop: spacing.md }} color={palette.primary} />}
      {!!error && <Text style={styles.error}>{error}</Text>}

      {result && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Details</Text>
          <Text style={styles.detail}>Order ID: <Text style={styles.detailStrong}>{result.orderId}</Text></Text>
          <Text style={styles.detail}>Customer Name: <Text style={styles.detailStrong}>{result.customerName}</Text></Text>
          <Text style={styles.detail}>Product Name: <Text style={styles.detailStrong}>{result.productName}</Text></Text>
          <Text style={styles.detail}>Quantity: <Text style={styles.detailStrong}>{result.quantity}</Text></Text>

          <View style={styles.statusRow}>
            <StatusChip value={result.paymentStatus} />
          </View>

          <Text style={styles.sectionTitle}>Order Progress</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
          </View>

          {result.timeline.map((item) => (
            <View key={item.stage} style={styles.timelineRow}>
              <View style={[styles.dot, item.completed && styles.dotActive]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.stageText, item.current && styles.stageCurrent]}>{item.stage}</Text>
                <Text style={styles.stageDate}>{item.stage} - {formatDate(item.date)}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <PrimaryButton title="Back to Home" type="secondary" onPress={() => navigation.navigate('Access')} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.bg },
  container: { padding: spacing.lg },
  heading: { fontSize: 30, fontWeight: '900', color: palette.text },
  sub: { marginTop: spacing.xs, marginBottom: spacing.xl, color: palette.muted },
  error: { marginTop: spacing.md, color: '#B21E12', fontWeight: '700' },
  card: {
    marginTop: spacing.xl,
    backgroundColor: palette.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  cardTitle: { color: palette.text, fontWeight: '900', fontSize: 18, marginBottom: spacing.sm },
  detail: { color: palette.muted, marginBottom: 4, fontSize: 14 },
  detailStrong: { color: palette.text, fontWeight: '800' },
  statusRow: { marginTop: spacing.sm, marginBottom: spacing.sm, flexDirection: 'row', gap: spacing.sm },
  sectionTitle: { color: palette.text, fontWeight: '800', marginBottom: spacing.sm, marginTop: spacing.sm },
  progressTrack: { height: 10, borderRadius: 99, backgroundColor: '#E9EDF7', overflow: 'hidden', marginBottom: spacing.md },
  progressFill: { height: '100%', backgroundColor: palette.primary },
  timelineRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.sm },
  dot: { width: 12, height: 12, borderRadius: 99, backgroundColor: '#D5DAE7', marginTop: 4, marginRight: spacing.sm },
  dotActive: { backgroundColor: '#2A9D8F' },
  stageText: { color: palette.text, fontWeight: '700' },
  stageCurrent: { color: palette.primary },
  stageDate: { color: palette.muted, fontSize: 12, marginTop: 2 },
});
