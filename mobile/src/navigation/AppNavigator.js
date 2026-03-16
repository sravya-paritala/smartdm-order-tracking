import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { AccessScreen } from '../screens/auth/AccessScreen';
import { CustomerTrackScreen } from '../screens/customer/CustomerTrackScreen';
import { DashboardScreen } from '../screens/seller/DashboardScreen';
import { OrdersScreen } from '../screens/seller/OrdersScreen';
import { CreateOrderScreen } from '../screens/seller/CreateOrderScreen';
import { RevenueScreen } from '../screens/seller/RevenueScreen';
import { AccountScreen } from '../screens/seller/AccountScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const SellerTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#B78BE8',
      tabBarInactiveTintColor: '#7F8BA7',
      tabBarLabelStyle: { fontWeight: '700', fontSize: 11 },
      tabBarStyle: { height: 62, paddingBottom: 8, paddingTop: 8 },
    }}
  >
    <Tab.Screen name="Dashboard" component={DashboardScreen} />
    <Tab.Screen name="Orders" component={OrdersScreen} />
    <Tab.Screen name="Create" component={CreateOrderScreen} />
    <Tab.Screen name="Revenue" component={RevenueScreen} />
    <Tab.Screen name="Account" component={AccountScreen} />
  </Tab.Navigator>
);

export const AppNavigator = () => {
  const { token } = useAuth();

  return (
    <NavigationContainer>
      {token ? (
        <SellerTabs />
      ) : (
        <Stack.Navigator
          initialRouteName="Access"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Access" component={AccessScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="TrackOrder" component={CustomerTrackScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};