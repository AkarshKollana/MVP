// src/navigation/AppNavigator.tsx
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import VideoUploadScreen from '../screens/VideoUploadScreen';
import VideoListScreen from '../screens/VideoListScreen';
import VideoPlayerScreen from '../screens/VideoPlayerScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="VideoUpload" component={VideoUploadScreen} />
                <Stack.Screen name="VideoList" component={VideoListScreen} />
                <Stack.Screen name="VideoPlayer" component={VideoPlayerScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
