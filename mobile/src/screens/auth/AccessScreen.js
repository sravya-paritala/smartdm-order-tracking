import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../../components/PrimaryButton';
import { palette, spacing } from '../../theme/tokens';

export const AccessScreen = ({ navigation }) => {
  return (
    <View style={styles.screen}>
      <Text style={styles.brand}>Smart DM</Text>
      <Text style={styles.title}>Order Tracking for Instagram Sellers</Text>
      <Text style={styles.subtitle}>Fast manual order entry, clear delivery updates, and live revenue visibility in one mobile workspace.</Text>

      <PrimaryButton title="Seller Login" onPress={() => navigation.navigate('Login')} />
      <PrimaryButton title="Create Seller Account" type="secondary" onPress={() => navigation.navigate('Register')} />
      <PrimaryButton title="Track My Order" type="secondary" onPress={() => navigation.navigate('TrackOrder')} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.bg,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  brand: {
    color: palette.primary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    color: palette.text,
    fontSize: 30,
    fontWeight: '900',
    lineHeight: 36,
  },
  subtitle: {
    color: palette.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
});