package components

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button, Snackbar } from '@mui/material';

const Home = () => {
    const { currentUser, signOut } = useAuth();
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');

    const handleSignOut = async () => {
        try {
            await signOut();
            setSnackbarMessage('Sign-out successful');
            setSnackbarSeverity('success');
            setSnackbarOpen(true);
        } catch (error) {
            setSnackbarMessage('Sign-out failed: ' + error.message);
            setSnackbarSeverity('error');
            setSnackbarOpen(true);
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <div>
            <h1>Welcome, {currentUser?.displayName}</h1>
            <Button variant="contained" color="primary" onClick={handleSignOut}>
                Sign Out
            </Button>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                message={snackbarMessage}
                severity={snackbarSeverity}
            />
        </div>
    );
};

export default Home;