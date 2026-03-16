import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { api } from '../../api/client';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { palette, radius, spacing } from '../../theme/tokens';

export const AccountScreen = () => {
  const { seller, updateSeller, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    businessName: '',
    ownerName: '',
    phone: '',
    instagramHandle: '',
    businessAddress: '',
  });

  useEffect(() => {
    setForm({
      businessName: seller?.businessName || '',
      ownerName: seller?.ownerName || '',
      phone: seller?.phone || '',
      instagramHandle: seller?.instagramHandle || '',
      businessAddress: seller?.businessAddress || '',
    });
  }, [seller]);

  const patch = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const saveProfile = async () => {
    setSaving(true);
    try {
      const response = await api.put('/auth/profile', form);
      await updateSeller(response.data.seller);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const doLogout = async () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm('Do you want to logout from Smart DM?');
      if (!confirmed) return;
      await logout();
      return;
    }

    await logout();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Account</Text>

      <View style={styles.card}>
        {!editing ? (
          <>
            <Text style={styles.label}>Business Name</Text>
            <Text style={styles.value}>{seller?.businessName || 'Smart DM Store'}</Text>

            <Text style={[styles.label, { marginTop: spacing.md }]}>Owner Name</Text>
            <Text style={styles.value}>{seller?.ownerName || seller?.fullName}</Text>

            <Text style={[styles.label, { marginTop: spacing.md }]}>Email</Text>
            <Text style={styles.value}>{seller?.email}</Text>

            <Text style={[styles.label, { marginTop: spacing.md }]}>Phone</Text>
            <Text style={styles.value}>{seller?.phone || '-'}</Text>

            <Text style={[styles.label, { marginTop: spacing.md }]}>Instagram Handle</Text>
            <Text style={styles.value}>{seller?.instagramHandle || '-'}</Text>

            <Text style={[styles.label, { marginTop: spacing.md }]}>Business Address</Text>
            <Text style={styles.value}>{seller?.businessAddress || '-'}</Text>

            <PrimaryButton title="Edit Profile" type="secondary" onPress={() => setEditing(true)} />
          </>
        ) : (
          <>
            <InputField label="Business Name" value={form.businessName} onChangeText={(v) => patch('businessName', v)} />
            <InputField label="Owner Name" value={form.ownerName} onChangeText={(v) => patch('ownerName', v)} />
            <InputField label="Phone" value={form.phone} onChangeText={(v) => patch('phone', v)} />
            <InputField label="Instagram Handle" value={form.instagramHandle} onChangeText={(v) => patch('instagramHandle', v)} />
            <InputField label="Business Address" value={form.businessAddress} onChangeText={(v) => patch('businessAddress', v)} multiline />

            <PrimaryButton title="Save Profile" onPress={saveProfile} loading={saving} />
            <PrimaryButton title="Cancel" type="secondary" onPress={() => setEditing(false)} />
          </>
        )}
      </View>

      <PrimaryButton title="Logout" onPress={doLogout} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.bg,
    padding: spacing.md,
  },
  heading: {
    color: palette.text,
    fontSize: 26,
    fontWeight: '900',
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: palette.card,
    borderRadius: radius.lg,
    borderColor: palette.border,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  label: {
    color: palette.muted,
    fontWeight: '700',
    fontSize: 12,
  },
  value: {
    color: palette.text,
    fontWeight: '800',
    marginTop: spacing.xs,
    fontSize: 16,
  },
});