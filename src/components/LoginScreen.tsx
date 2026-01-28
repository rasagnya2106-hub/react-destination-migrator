package src.components;

import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { AppBar, Toolbar, Typography } from '@mui/material';
import PrimaryButton from './PrimaryButton';

const LoginScreen: React.FC = () => {
    const history = useHistory();
    const [loading, setLoading] = useState(false);

    const handleLogin = () => {
        setLoading(true);
        // Simulate login process
        setTimeout(() => {
            history.push('/home');
        }, 1000);
    };

    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6">Login</Typography>
                </Toolbar>
            </AppBar>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <PrimaryButton label="Login" onClick={handleLogin} disabled={loading} />
            </div>
        </>
    );
};

export default LoginScreen;