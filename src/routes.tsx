package src

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeScreen from './HomeScreen';

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/home" element={<HomeScreen />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;