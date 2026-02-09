package src;

import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from './firebaseConfig';

interface HomePageProps {
    name: string;
    email: string;
}

const HomePage: React.FC<HomePageProps> = ({ name, email }) => {
    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Error signing out: ", error);
        }
    };

    return (
        <div>
            <h1>Welcome, {name}!</h1>
            <p>Email: {email}</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default HomePage;