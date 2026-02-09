package src;

import firebase from 'firebase/app';
import 'firebase/auth';

class AuthenticationService {
    async signInWithGoogle() {
        const provider = new firebase.auth.GoogleAuthProvider();
        try {
            const result = await firebase.auth().signInWithPopup(provider);
            return result.user;
        } catch (error) {
            throw new Error(error.message);
        }
    }
}