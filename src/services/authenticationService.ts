package src.services;

import firebase from 'firebase/app';
import 'firebase/auth';
import { GoogleAuthProvider } from 'firebase/auth';
import { ScaffoldMessenger } from 'your-ui-library'; // Replace with actual UI library import

const provider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
    try {
        const result = await firebase.auth().signInWithPopup(provider);
        const user = result.user;
        return user;
    } catch (error) {
        if (error.code === 'auth/account-exists-with-different-credential') {
            ScaffoldMessenger.show('An account already exists with a different credential.');
        } else if (error.code === 'auth/invalid-credential') {
            ScaffoldMessenger.show('The credential is invalid.');
        } else {
            ScaffoldMessenger.show('An error occurred during sign-in.');
        }
    }
};

export const signOut = async () => {
    try {
        await firebase.auth().signOut();
    } catch (error) {
        ScaffoldMessenger.show('An error occurred during sign-out.');
    }
};