/**
 * App Navigator
 * Main navigation structure
 */

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeScreen, HabitEditorScreen, SettingsScreen, AnalyticsScreen} from '@/screens';
import {useTheme} from '@/theme';
import {Text} from 'react-native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => {
  const theme = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: theme.colors.background},
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="HabitEditor"
        component={HabitEditorScreen}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          animation: 'slide_from_right',
        }}
      />
    </Stack.Navigator>
  );
};

const TabIcon: React.FC<{label: string; focused: boolean}> = ({label, focused}) => {
  const theme = useTheme();
  return (
    <Text style={{color: focused ? theme.colors.primary : theme.colors.textSecondary, fontSize: 24}}>
      {label === 'Habits' ? '●' : '⚙'}
    </Text>
  );
};

export const AppNavigator: React.FC = () => {
  const theme = useTheme();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            paddingBottom: 8,
            paddingTop: 8,
            height: 60,
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textSecondary,
        }}>
        <Tab.Screen
          name="HabitsTab"
          component={HomeStack}
          options={{
            tabBarLabel: 'Habits',
            tabBarIcon: ({focused}) => <TabIcon label="Habits" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="SettingsTab"
          component={SettingsScreen}
          options={{
            tabBarLabel: 'Settings',
            tabBarIcon: ({focused}) => <TabIcon label="Settings" focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
