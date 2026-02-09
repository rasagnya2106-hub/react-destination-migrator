package src.components;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { initializeFirebase, signInWithGoogle } from '../services/AuthenticationService';
import { CustomColors } from '../styles/CustomColors';
import { Spinner } from '../components/Spinner';

const SignInScreen: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const initFirebase = async () => {
            try {
                await initializeFirebase();
                setLoading(false);
            } catch (err) {
                setError('Failed to initialize Firebase');
                setLoading(false);
            }
        };
        initFirebase();
    }, []);

    const handleSignIn = async () => {
        try {
            await signInWithGoogle();
            navigate('/home');
        } catch (err) {
            setError('Sign-in failed');
        }
    };

    return (
        <div style={{ backgroundColor: CustomColors.firebaseNavy, height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            {loading ? (
                <Spinner />
            ) : (
                <>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <h1 style={{ color: CustomColors.firebaseYellow }}>Sign In</h1>
                    <button onClick={handleSignIn} style={{ backgroundColor: CustomColors.firebaseOrange, color: 'white' }}>
                        Sign in with Google
                    </button>
                </>
            )}
        </div>
    );
};

export default SignInScreen;