package src;

import React from 'react';
import { RouteProps } from 'react-router-dom';
import HomeScreen from './components/HomeScreen';

const routes: { [key: string]: React.FC<RouteProps> } = {
    '/home': HomeScreen,
};

export default routes;