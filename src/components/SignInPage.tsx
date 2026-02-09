package components

import React, { useState } from 'react';
import { Button, Snackbar } from '@mui/material';
import { signInWithGoogle } from '../services/Authentication';

const SignInPage = () => {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState('');

    const handleSignIn = async () => {
        try {
            await signInWithGoogle();
            // Navigate to home screen
        } catch (error) {
            setMessage('Sign-in failed. Please try again.');
            setOpen(true);
        }
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <div>
            <Button variant="contained" onClick={handleSignIn}>
                Sign in with Google
            </Button>
            <Snackbar
                open={open}
                autoHideDuration={6000}
                onClose={handleClose}
                message={message}
            />
        </div>
    );
};

export default SignInPage;