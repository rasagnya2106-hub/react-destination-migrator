package src.services;

import firebase from 'firebase/app';
import 'firebase/auth';

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

export const initializeFirebase = (): Promise<firebase.User | null> => {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    return firebase.auth().onAuthStateChanged(user => {
        return user;
    });
};

export const signInWithGoogle = (): Promise<string> => {
    const provider = new firebase.auth.GoogleAuthProvider();
    return firebase.auth().signInWithPopup(provider)
        .then(result => {
            return `User signed in: ${result.user?.displayName}`;
        })
        .catch(error => {
            return `Error during sign-in: ${error.message}`;
        });
};

export const signOut = (): Promise<string> => {
    return firebase.auth().signOut()
        .then(() => {
            return 'User signed out successfully';
        })
        .catch(error => {
            return `Error during sign-out: ${error.message}`;
        });
};