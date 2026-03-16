import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { palette, spacing } from '../../theme/tokens';

export const LoginScreen = ({ navigation }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      await login(email.trim(), password);
    } catch (error) {
      Alert.alert('Login failed', error?.response?.data?.message || 'Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = () => {
    Alert.alert('Forgot Password', 'Please contact app admin to reset your password for now.');
  };

  return (
    <View style={styles.screen}>
      <TouchableOpacity style={styles.backWrap} onPress={() => navigation.navigate('Access')}>
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Seller Login</Text>
      <Text style={styles.sub}>Access your orders and daily business metrics.</Text>

      <InputField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <InputField label="Password" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.forgotWrap} onPress={forgotPassword}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <PrimaryButton title="Login" onPress={handleLogin} loading={loading} />

      <TouchableOpacity style={styles.linkWrap} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>New seller? Create an account</Text>
      </TouchableOpacity>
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
  backWrap: { marginBottom: spacing.md },
  backText: { color: palette.primary, fontWeight: '800' },
  heading: {
    color: palette.text,
    fontSize: 28,
    fontWeight: '900',
  },
  sub: {
    color: palette.muted,
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  forgotWrap: { alignItems: 'flex-end' },
  forgotText: { color: palette.primary, fontWeight: '700' },
  linkWrap: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  link: {
    color: palette.primary,
    fontWeight: '700',
  },
});