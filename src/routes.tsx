package src;

import React from 'react';
import { Route } from 'react-router-dom';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';

const appRoutes = [
    <Route path="/" element={<LoginScreen />} key="login" />,
    <Route path="/home" element={<HomeScreen />} key="home" />
];

export default appRoutes;