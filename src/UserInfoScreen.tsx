package src;

import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { signOut } from './Authentication';
import ElevatedButton from './ElevatedButton';
import './UserInfoScreen.css';
import { CustomColors, Colors } from './Colors';

interface User {
    photoURL?: string;
    displayName: string;
    email: string;
}

interface UserInfoScreenProps {
    user: User;
}

const UserInfoScreen: React.FC<UserInfoScreenProps> = ({ user }) => {
    const [isSigningOut, setIsSigningOut] = useState(false);
    const history = useHistory();

    const handleSignOut = async () => {
        setIsSigningOut(true);
        await signOut();
        history.push('/sign-in');
    };

    return (
        <div className="user-info-screen">
            {user.photoURL ? (
                <img src={user.photoURL} alt="User" className="user-photo" />
            ) : (
                <div className="default-user-icon" style={{ width: 60, height: 60, backgroundColor: CustomColors.firebaseGrey }} />
            )}
            <h1>{`Hello, ${user.displayName}`}</h1>
            <h2>{user.email}</h2>
            <p>You are signed in. Click below to sign out.</p>
            {isSigningOut ? (
                <div className="loading-spinner" style={{ color: Colors.white }} />
            ) : (
                <ElevatedButton onClick={handleSignOut}>Sign Out</ElevatedButton>
            )}
        </div>
    );
};

export default UserInfoScreen;