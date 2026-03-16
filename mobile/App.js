import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { SoftBackground } from './src/components/SoftBackground';
import { AppNavigator } from './src/navigation/AppNavigator';
import { palette } from './src/theme/tokens';

const Bootstrap = () => {
  const { isBooting } = useAuth();

  if (isBooting) {
    return (
      <View style={styles.loaderWrap}>
        <ActivityIndicator size="large" color={palette.primary} />
      </View>
    );
  }

  return <AppNavigator />;
};

export default function App() {
  return (
    <AuthProvider>
      <SoftBackground>
        <Bootstrap />
      </SoftBackground>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loaderWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.bg,
  },
});