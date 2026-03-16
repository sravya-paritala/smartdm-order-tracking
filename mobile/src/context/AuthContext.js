import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api, setAuthToken } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [seller, setSeller] = useState(null);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const restore = async () => {
      const savedToken = await AsyncStorage.getItem('smartdm_token');
      const savedSeller = await AsyncStorage.getItem('smartdm_seller');
      if (savedToken) {
        setAuthToken(savedToken);
        setToken(savedToken);
      }
      if (savedSeller) {
        setSeller(JSON.parse(savedSeller));
      }
      setIsBooting(false);
    };

    restore();
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    const nextToken = response.data.token;
    const nextSeller = response.data.seller;

    setToken(nextToken);
    setSeller(nextSeller);
    setAuthToken(nextToken);

    await AsyncStorage.setItem('smartdm_token', nextToken);
    await AsyncStorage.setItem('smartdm_seller', JSON.stringify(nextSeller));
  };

  const register = async (businessName, ownerName, email, password) => {
    const response = await api.post('/auth/register', { businessName, ownerName, email, password });
    const nextToken = response.data.token;
    const nextSeller = response.data.seller;

    setToken(nextToken);
    setSeller(nextSeller);
    setAuthToken(nextToken);

    await AsyncStorage.setItem('smartdm_token', nextToken);
    await AsyncStorage.setItem('smartdm_seller', JSON.stringify(nextSeller));
  };

  const updateSeller = async (nextSeller) => {
    setSeller(nextSeller);
    await AsyncStorage.setItem('smartdm_seller', JSON.stringify(nextSeller));
  };

  const logout = async () => {
    setToken(null);
    setSeller(null);
    setAuthToken(null);
    await AsyncStorage.multiRemove(['smartdm_token', 'smartdm_seller']);
  };

  const value = useMemo(
    () => ({ token, seller, isBooting, login, register, updateSeller, logout }),
    [token, seller, isBooting]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
};