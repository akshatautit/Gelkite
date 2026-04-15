import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/main/DashboardScreen';
import ChatListScreen from '../screens/main/ChatListScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import ChatScreen from '../screens/main/ChatScreen';

// 🎓 STEP 1: Define what parameters each screen expects.
// This makes our navigation "Type-Safe" (TypeScript will warn us if we miss a param).
export type MainStackParamList = {
  Tabs: undefined; // The tab navigator doesn't need params
  Chat: { 
    chatId?: string; 
    agentName?: string; 
    mood?: 'Chill' | 'Energetic' | 'Focused' | 'Playful' | 'Random'; // The mood we selected!
  };
};

// 🎓 STEP 2: Define parameters for the Bottom Tabs
export type TabParamList = {
  Dashboard: undefined;
  ChatList: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();

// 🎓 STEP 3: The Tab Navigator
// This creates the bottom menu bar you see in the app.
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4F46E5', // Color when a tab is selected
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#F1F5F9',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        }
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="ChatList" component={ChatListScreen} options={{ title: 'Messages' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// 🎓 STEP 4: The Main Navigator
// This is the "Root" of our app. It handles switching between the main Tabs and the Chat screen.
export const MainNavigator = () => {
  return (
    <Stack.Navigator>
      {/* First, we show the Tab Navigator */}
      <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
      
      {/* Then, we define the Chat Screen so we can "push" it on top when a mood is clicked */}
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen} 
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

