package src.services;

import firebase from 'firebase/app';
import 'firebase/storage';
import 'firebase/firestore';

class FirebaseService {
    private firebaseConfig = {
        apiKey: "YOUR_API_KEY",
        authDomain: "YOUR_AUTH_DOMAIN",
        projectId: "YOUR_PROJECT_ID",
        storageBucket: "YOUR_STORAGE_BUCKET",
        messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
        appId: "YOUR_APP_ID"
    };

    private app: firebase.app.App;
    private storage: firebase.storage.Storage;
    private firestore: firebase.firestore.Firestore;

    constructor() {
        this.app = firebase.initializeApp(this.firebaseConfig);
        this.storage = this.app.storage();
        this.firestore = this.app.firestore();
    }

    public async uploadImage(file: File): Promise<string> {
        const storageRef = this.storage.ref();
        const fileRef = storageRef.child(file.name);
        try {
            await fileRef.put(file);
            return await fileRef.getDownloadURL();
        } catch (error) {
            throw new Error(`Image upload failed: ${error.message}`);
        }
    }

    public async fetchImages(): Promise<any[]> {
        try {
            const snapshot = await this.firestore.collection('images').get();
            return snapshot.docs.map(doc => doc.data());
        } catch (error) {
            throw new Error(`Image retrieval failed: ${error.message}`);
        }
    }
}

export default new FirebaseService();