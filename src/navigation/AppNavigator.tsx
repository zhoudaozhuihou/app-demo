import React from 'react';
import {NavigationContainer, DarkTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DashboardScreen from 'src/screens/DashboardScreen';
import WorkoutScreen from 'src/screens/WorkoutScreen';
import NutritionScreen from 'src/screens/NutritionScreen';
import SleepScreen from 'src/screens/SleepScreen';
import ProgressScreen from 'src/screens/ProgressScreen';

export type RootStackParamList = {
  Root: undefined;
  WorkoutDetail: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const AppTabs = () => (
  <Tab.Navigator
    screenOptions={({route}) => ({
      headerShown: false,
      tabBarStyle: {
        backgroundColor: 'rgba(7,11,18,0.9)',
        borderTopColor: 'rgba(255,255,255,0.08)'
      },
      tabBarActiveTintColor: '#4DE2C6',
      tabBarInactiveTintColor: 'rgba(255,255,255,0.6)',
      tabBarIcon: ({color, size}) => {
        const icons: Record<string, string> = {
          Dashboard: 'view-dashboard-outline',
          Workout: 'dumbbell',
          Nutrition: 'food-apple-outline',
          Sleep: 'weather-night',
          Progress: 'chart-areaspline'
        };
        return <Icon name={icons[route.name] ?? 'circle'} color={color} size={size} />;
      }
    })}
  >
    <Tab.Screen name="Dashboard" component={DashboardScreen} options={{title: '仪表盘'}} />
    <Tab.Screen name="Workout" component={WorkoutScreen} options={{title: '运动'}} />
    <Tab.Screen name="Nutrition" component={NutritionScreen} options={{title: '营养'}} />
    <Tab.Screen name="Sleep" component={SleepScreen} options={{title: '睡眠'}} />
    <Tab.Screen name="Progress" component={ProgressScreen} options={{title: '趋势'}} />
  </Tab.Navigator>
);

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#070B12',
    card: 'rgba(15,20,30,0.92)'
  }
};

const linking = {
  prefixes: ['healthdemo://', 'https://health.demo'],
  config: {
    screens: {
      Root: {
        screens: {
          Dashboard: 'dashboard',
          Workout: 'workout',
          Nutrition: 'nutrition',
          Sleep: 'sleep',
          Progress: 'progress'
        }
      }
    }
  }
};

const AppNavigator = () => (
  <NavigationContainer theme={navigationTheme} linking={linking} fallback={<></>}>
    <Stack.Navigator>
      <Stack.Screen name="Root" component={AppTabs} options={{headerShown: false}} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
