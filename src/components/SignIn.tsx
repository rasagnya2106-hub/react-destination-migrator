package components

import React, { useState } from 'react';
import { Button, CircularProgress, Snackbar } from '@mui/material';
import { signInWithGoogle } from '../services/Authentication';

const SignIn = () => {
    const [loading, setLoading] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');

    const handleSignIn = async () => {
        setLoading(true);
        try {
            await signInWithGoogle();
            setSnackbarMessage('Sign-in successful!');
            setSnackbarSeverity('success');
        } catch (error) {
            setSnackbarMessage('Sign-in failed. Please try again.');
            setSnackbarSeverity('error');
        } finally {
            setLoading(false);
            setSnackbarOpen(true);
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <div>
            <Button onClick={handleSignIn} disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Sign in with Google'}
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

export default SignIn;