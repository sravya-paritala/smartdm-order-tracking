import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette, radius, spacing } from '../theme/tokens';

export const RevenueBarChart = ({ data = [] }) => {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Weekly Revenue</Text>
      <View style={styles.chartArea}>
        {data.map((item) => (
          <View key={item.label} style={styles.col}>
            <View style={styles.track}>
              <View style={[styles.bar, { height: `${Math.max((item.value / max) * 100, 6)}%` }]} />
            </View>
            <Text style={styles.dayLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
  },
  title: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  chartArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
  },
  col: {
    alignItems: 'center',
    width: 34,
  },
  track: {
    width: 24,
    height: 140,
    borderRadius: 99,
    backgroundColor: '#EEF2F9',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    backgroundColor: palette.primary,
    borderRadius: 99,
    minHeight: 8,
  },
  dayLabel: {
    marginTop: spacing.sm,
    color: palette.muted,
    fontSize: 11,
    fontWeight: '700',
  },
});