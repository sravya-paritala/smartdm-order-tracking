import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { currency } from '../utils/formatters';
import { palette, radius, spacing } from '../theme/tokens';
import { StatusChip } from './StatusChip';

export const OrderCard = ({ order, onEdit, onDelete, compact = false }) => (
  <View style={styles.card}>
    <View style={styles.rowBetween}>
      <Text style={styles.orderId}>{order.orderId}</Text>
      <Text style={styles.amount}>{currency(order.totalAmount)}</Text>
    </View>

    <Text style={styles.name}>{order.customerName}</Text>
    <Text style={styles.product}>{order.productName} x {order.quantity}</Text>

    <View style={styles.metaRow}>
      <StatusChip value={order.orderStatus} />
      <StatusChip value={order.paymentStatus} />
    </View>

    {!compact && (
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={onEdit}>
          <Text style={styles.actionLabel}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.deleteBtn]} onPress={onDelete}>
          <Text style={[styles.actionLabel, styles.deleteLabel]}>Delete</Text>
        </TouchableOpacity>
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    color: palette.primary,
    fontWeight: '800',
    fontSize: 13,
  },
  amount: {
    color: palette.text,
    fontWeight: '800',
    fontSize: 16,
  },
  name: {
    marginTop: spacing.sm,
    color: palette.text,
    fontWeight: '700',
    fontSize: 16,
  },
  product: {
    marginTop: 4,
    color: palette.muted,
    fontSize: 13,
  },
  metaRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actions: {
    marginTop: spacing.md,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: palette.border,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  actionLabel: {
    color: palette.text,
    fontWeight: '700',
    fontSize: 13,
  },
  deleteBtn: {
    borderColor: '#FFD3CF',
    backgroundColor: '#FFF5F3',
  },
  deleteLabel: {
    color: palette.danger,
  },
});