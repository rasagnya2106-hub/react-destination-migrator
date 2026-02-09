package components;

import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Snackbar, Button } from '@mui/material';
import { Authentication } from '../services/Authentication';

const HomePage = () => {
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const history = useHistory();

    const handleSignOut = async () => {
        try {
            await Authentication.signOut();
            history.push('/sign-in');
        } catch (error) {
            setSnackbarMessage('Error signing out. Please try again.');
            setSnackbarOpen(true);
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <div>
            <h1>Welcome to the Home Page</h1>
            <Button variant="contained" color="primary" onClick={handleSignOut}>
                Sign Out
            </Button>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                message={snackbarMessage}
            />
        </div>
    );
};

export default HomePage;