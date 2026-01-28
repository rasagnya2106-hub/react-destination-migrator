package src.components;

import React from 'react';
import { useHistory } from 'react-router-dom';
import { Button, Typography, Container } from '@mui/material';

const LoginScreen: React.FC = () => {
    const history = useHistory();

    const handleLogin = () => {
        history.push('/home');
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" align="center" gutterBottom>
                Login
            </Typography>
            <Button 
                variant="contained" 
                color="primary" 
                fullWidth 
                onClick={handleLogin}
            >
                Login
            </Button>
        </Container>
    );
};

export default LoginScreen;