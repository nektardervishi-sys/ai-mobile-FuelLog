import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import LoginScreen from './src/screens/Auth/LoginScreen';
import RegisterScreen from './src/screens/Auth/RegisterScreen';
import HomeScreen from './src/screens/Main/HomeScreen';
import AddLogScreen from './src/screens/Main/AddLogScreen';
import StatsScreen from './src/screens/Main/StatsScreen';

const AuthStack = createStackNavigator();
const Tab = createBottomTabNavigator();
const MainStack = createStackNavigator();

function AuthNavigator() {
    return (
        <AuthStack.Navigator id="AuthStack" screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="Register" component={RegisterScreen} />
        </AuthStack.Navigator>
    );
}

function TabNavigator() {
    return (
        <Tab.Navigator
            id="MainTabs"
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#0F172A',
                    borderTopColor: '#334155',
                },
                tabBarActiveTintColor: '#38BDF8',
                tabBarInactiveTintColor: '#64748B',
            }}
        >
            <Tab.Screen name="Logs" component={HomeScreen} />
            <Tab.Screen name="Stats" component={StatsScreen} />
        </Tab.Navigator>
    );
}

function MainNavigator() {
    return (
        <MainStack.Navigator id="RootStack" screenOptions={{ headerShown: false }}>
            <MainStack.Screen name="MainTabs" component={TabNavigator} />
            <MainStack.Screen name="AddLog" component={AddLogScreen} options={{ presentation: 'modal' }} />
        </MainStack.Navigator>
    );
}

function Navigation() {
    const { session, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F172A' }}>
                <ActivityIndicator size="large" color="#38BDF8" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {session && session.user ? <MainNavigator /> : <AuthNavigator />}
        </NavigationContainer>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <StatusBar style="light" />
            <Navigation />
        </AuthProvider>
    );
}
