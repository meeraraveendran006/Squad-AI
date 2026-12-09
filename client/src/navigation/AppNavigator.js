import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Context
import { AuthContext } from '../context/AuthContext';

// Screens
import LoginScreen from '../screens/auth/LoginScreen';
import NgoDashboardScreen from '../screens/ngo/NgoDashboardScreen';
import VolunteerHomeScreen from '../screens/volunteer/VolunteerHomeScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { token, user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : user?.role === 'ngo' ? (
          <Stack.Screen name="NgoDashboard" component={NgoDashboardScreen} />
        ) : (
          <Stack.Screen name="VolunteerHome" component={VolunteerHomeScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}