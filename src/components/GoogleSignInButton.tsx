package components;

import React, { useState } from 'react';
import { Button, CircularProgress } from '@mui/material';
import { signInWithGoogle } from '../services/authenticationService';
import { useHistory } from 'react-router-dom';

const GoogleSignInButton: React.FC = () => {
    const [isSigningIn, setIsSigningIn] = useState(false);
    const history = useHistory();

    const handleSignIn = async () => {
        setIsSigningIn(true);
        try {
            await signInWithGoogle();
            history.push('/home');
        } catch (error) {
            console.error("Sign-in failed", error);
        } finally {
            setIsSigningIn(false);
        }
    };

    return (
        <Button 
            variant="contained" 
            color="primary" 
            onClick={handleSignIn} 
            disabled={isSigningIn} 
            style={{ padding: '10px 20px', display: 'flex', alignItems: 'center' }}
        >
            {isSigningIn ? <CircularProgress size={24} /> : 'Sign in with Google'}
        </Button>
    );
};

export default GoogleSignInButton;