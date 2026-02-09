package src;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CircularProgress } from '@mui/material';
import AuthenticationService from './AuthenticationService';
import './GoogleSignInButton.css';

const GoogleSignInButton: React.FC = () => {
    const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleSignIn = async () => {
        setIsSigningIn(true);
        try {
            await AuthenticationService.signInWithGoogle();
            navigate('/home');
        } catch (error) {
            setIsSigningIn(false);
            // Handle error (e.g., display error message)
        }
    };

    return (
        <div className="google-sign-in-button" onClick={handleSignIn}>
            {isSigningIn ? (
                <CircularProgress />
            ) : (
                <>
                    <img src="/path/to/google-logo.png" alt="Google Logo" />
                    <span>Sign in with Google</span>
                </>
            )}
        </div>
    );
};

export default GoogleSignInButton;