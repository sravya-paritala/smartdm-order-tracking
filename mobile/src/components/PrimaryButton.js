import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { palette, radius, spacing } from '../theme/tokens';

export const PrimaryButton = ({ title, onPress, loading, type = 'primary' }) => (
  <TouchableOpacity
    style={[styles.button, type === 'secondary' ? styles.secondary : styles.primary]}
    onPress={onPress}
    activeOpacity={0.9}
    disabled={loading}
  >
    {loading ? (
      <ActivityIndicator color={type === 'secondary' ? palette.text : '#fff'} />
    ) : (
      <Text style={[styles.label, type === 'secondary' ? styles.secondaryLabel : styles.primaryLabel]}>{title}</Text>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  primary: {
    backgroundColor: palette.primary,
  },
  secondary: {
    backgroundColor: palette.primarySoft,
  },
  label: {
    fontWeight: '700',
    fontSize: 15,
  },
  primaryLabel: {
    color: '#fff',
  },
  secondaryLabel: {
    color: palette.text,
  },
});