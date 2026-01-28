package src.screens;

import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import { useHistory } from 'react-router-dom';

const HomeScreen: React.FC = () => {
    const history = useHistory();

    const navigateTo = (path: string) => {
        history.push(path);
    };

    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Welcome to the Home Screen
            </Typography>
            <Button variant="contained" color="primary" onClick={() => navigateTo('/about')}>
                Go to About
            </Button>
            <Button variant="contained" color="secondary" onClick={() => navigateTo('/contact')}>
                Go to Contact
            </Button>
        </Container>
    );
};

export default HomeScreen;