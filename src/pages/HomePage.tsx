package src.pages;

import React from 'react';
import { useHistory } from 'react-router-dom';
import { authenticationService } from '../services/authenticationService';

const HomePage: React.FC = () => {
    const history = useHistory();

    const handleSignOut = () => {
        authenticationService.signOut();
        history.push('/login');
    };

    return (
        <div>
            <h1>Welcome to the Home Page</h1>
            <button onClick={handleSignOut}>Sign Out</button>
        </div>
    );
};

export default HomePage;