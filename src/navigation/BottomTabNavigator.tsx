import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/home/HomeScreen';
import { MyTicketsScreen } from '../screens/bookings/MyBookingsScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { Icon } from '../components';
import { useTheme } from '../hooks/useTheme';

export type BottomTabParamList = {
  Home: undefined;
  MyTickets: undefined;
  Notifications: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTabNavigator = () => {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarShowLabel: false, // Cleaner minimalist look for floating pill
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: 16,
          left: 20,
          right: 20,
          backgroundColor: colors.surfaceElevated,
          borderRadius: 32,
          borderWidth: 1,
          borderColor: colors.border,
          height: 64,
          paddingBottom: 0, // Centered icons
          elevation: 8,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.25,
          shadowRadius: 10,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: 'home' | 'ticket' | 'bell' | 'user' = 'home';
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'MyTickets') iconName = 'ticket';
          else if (route.name === 'Notifications') iconName = 'bell';
          else if (route.name === 'Profile') iconName = 'user';

          return (
            <Icon
              name={iconName}
              size={focused ? 26 : 22}
              color={color}
              shadow={focused}
              shadowColor={color}
              style={{
                opacity: focused ? 1 : 0.65,
                transform: [{ scale: focused ? 1.08 : 1.0 }],
              }}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen 
        name="MyTickets" 
        component={MyTicketsScreen} 
        options={{ title: 'Bookings' }}
      />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
