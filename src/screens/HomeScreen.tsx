package src.screens;

import React from 'react';
import { View, Text, Button } from 'react-native';

const HomeScreen = ({ navigation, user }) => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Welcome, {user.name}!</Text>
            <Button title="Log Out" onPress={() => navigation.navigate('Login')} />
            <Button title="Go to Profile" onPress={() => navigation.navigate('Profile')} />
        </View>
    );
};

export default HomeScreen;