package src;

import firebase from 'firebase/app';
import 'firebase/auth';

export class Authentication {
    static async signOut(): Promise<void> {
        try {
            await firebase.auth().signOut();
        } catch (error) {
            throw new Error(`Sign out failed: ${error.message}`);
        }
    }
}