package authentication;

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth, GoogleAuthProvider, signInWithCredential, signOut, onAuthStateChanged } from 'firebase/auth';
import { Snackbar } from '@mui/material';

const Authentication = () => {
    const navigate = useNavigate();
    const auth = getAuth();
    const provider = new GoogleAuthProvider();
    const [snackbarOpen, setSnackbarOpen] = React.useState(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState('');

    useEffect(() => {
        initializeFirebase();
    }, []);

    const initializeFirebase = () => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                navigate('/home');
            }
        });
    };

    const signInWithGoogle = async () => {
        try {
            const result = await auth.signInWithPopup(provider);
            const user = result.user;
            navigate('/user-info');
        } catch (error) {
            handleSignInError(error);
        }
    };

    const handleSignInError = (error) => {
        switch (error.code) {
            case 'auth/account-exists-with-different-credential':
                customSnackBar('An account already exists with a different credential.');
                break;
            case 'auth/invalid-credential':
                customSnackBar('The credential is invalid.');
                break;
            default:
                customSnackBar('Sign-in failed. Please try again.');
        }
    };

    const signOutUser = async () => {
        try {
            await signOut(auth);
            customSnackBar('Successfully signed out.');
        } catch (error) {
            customSnackBar('Sign-out failed. Please try again.');
        }
    };

    const customSnackBar = (message) => {
        setSnackbarMessage(message);
        setSnackbarOpen(true);
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                message={snackbarMessage}
            />
        </>
    );
};

export default Authentication;