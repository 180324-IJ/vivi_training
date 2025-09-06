import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';


import HomeScreen from './screens/HomeScreen';
import RoutinesScreen from './screens/RoutinesScreen';
import ProgressScreen from './screens/ProgressScreen';
import NutritionScreen from './screens/NutritionScreen';
import CommunityScreen from './screens/CommunityScreen';
import PackScreen from './screens/PackScreen';
import SpaceScreen from './screens/SpaceScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Inicio') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Rutinas') {
              iconName = focused ? 'barbell' : 'barbell-outline';
            } else if (route.name === 'Progreso') {
              iconName = focused ? 'stats-chart' : 'stats-chart-outline';
            } else if (route.name === 'Nutrición') {
              iconName = focused ? 'nutrition' : 'nutrition-outline';
            } else if (route.name === 'Comunidad') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Paquetes') {
              iconName = focused ? 'bag' : 'bag-outline';
            } else if (route.name === 'Espacio') {
              iconName = focused ? 'business' : 'business-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#6A0DAD',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Inicio" component={HomeScreen} />
        <Tab.Screen name="Rutinas" component={RoutinesScreen} />
        <Tab.Screen name="Progreso" component={ProgressScreen} />
        <Tab.Screen name="Nutrición" component={NutritionScreen} />
        <Tab.Screen name="Comunidad" component={CommunityScreen} />
        <Tab.Screen name="Paquetes" component={PackScreen} />
        <Tab.Screen name="Espacio" component={SpaceScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}