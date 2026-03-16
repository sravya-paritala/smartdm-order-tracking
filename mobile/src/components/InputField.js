import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { palette, radius, spacing } from '../theme/tokens';

export const InputField = ({ label, ...props }) => (
  <View style={styles.block}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholderTextColor="#9DA6BD"
      {...props}
    />
  </View>
);

const styles = StyleSheet.create({
  block: {
    marginBottom: spacing.md,
  },
  label: {
    color: palette.text,
    fontSize: 13,
    marginBottom: spacing.xs,
    fontWeight: '700',
  },
  input: {
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: palette.text,
  },
});