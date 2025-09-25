import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SCREENS } from '../screens';
import HomeStack from '../stacks/HomeStack';
import StatisticsScreen from '@/screens/Statistics/StatisticsScreen';
import ProfileScreen from '@/screens/Profile/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/state/theme/ThemeContext';

const Tab = createBottomTabNavigator();

export default function TabNavigator(){
  const colors = useThemeColors();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontSize: 12 },
        tabBarIcon: ({ color, size }) => {
          const map = {
            [SCREENS.TAB_HOME]: 'list-outline',
            [SCREENS.TAB_STATS]: 'stats-chart-outline',
            [SCREENS.TAB_PROFILE]: 'person-circle-outline',
          };
          return <Ionicons name={map[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={SCREENS.TAB_HOME} component={HomeStack} options={{ title: 'Звички' }} />
      <Tab.Screen name={SCREENS.TAB_STATS} component={StatisticsScreen} options={{ title: 'Статистика' }} />
      <Tab.Screen name={SCREENS.TAB_PROFILE} component={ProfileScreen} options={{ title: 'Профіль' }} />
    </Tab.Navigator>
  );
}