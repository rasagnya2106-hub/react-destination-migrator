package services;

import { getAuth } from "firebase/auth";
import { Firestore, collection, doc, getFirestore, onSnapshot, setDoc, deleteDoc, QuerySnapshot } from "firebase/firestore";

type Note = {
    id: string;
    content: string;
};

const db = getFirestore();

export function updateNotesRef(uid: string) {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
        throw new Error("User is not authenticated");
    }

    const notesRef = collection(db, `users/${uid}/notes`).withConverter({
        toFirestore: (note: Note) => {
            return {
                content: note.content,
            };
        },
        fromFirestore: (snapshot: any) => {
            const data = snapshot.data();
            return {
                id: snapshot.id,
                content: data.content,
            } as Note;
        },
    });

    const addNote = async (note: Note) => {
        try {
            await setDoc(doc(notesRef, note.id), note);
        } catch (error) {
            console.error("Error adding note: ", error);
        }
    };

    const deleteNote = async (noteId: string) => {
        try {
            await deleteDoc(doc(notesRef, noteId));
        } catch (error) {
            console.error("Error deleting note: ", error);
        }
    };

    const updateNote = async (note: Note) => {
        try {
            await setDoc(doc(notesRef, note.id), note);
        } catch (error) {
            console.error("Error updating note: ", error);
        }
    };

    const subscribeToNotes = (callback: (snapshot: QuerySnapshot<Note>) => void) => {
        return onSnapshot(notesRef, callback);
    };

    return {
        addNote,
        deleteNote,
        updateNote,
        subscribeToNotes,
    };
}