import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { palette, spacing } from '../../theme/tokens';

export const RegisterScreen = ({ navigation }) => {
  const { register } = useAuth();
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);
      await register(businessName.trim(), ownerName.trim(), email.trim(), password);
    } catch (error) {
      Alert.alert('Registration failed', error?.response?.data?.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <TouchableOpacity style={styles.backWrap} onPress={() => navigation.navigate('Access')}>
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Create Seller Account</Text>
      <Text style={styles.sub}>Set up your Smart DM workspace in minutes.</Text>

      <InputField label="Business Name" value={businessName} onChangeText={setBusinessName} />
      <InputField label="Owner Name" value={ownerName} onChangeText={setOwnerName} />
      <InputField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <InputField label="Password" value={password} onChangeText={setPassword} secureTextEntry />

      <PrimaryButton title="Register" onPress={handleRegister} loading={loading} />

      <TouchableOpacity style={styles.linkWrap} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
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
  linkWrap: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  link: {
    color: palette.primary,
    fontWeight: '700',
  },
});