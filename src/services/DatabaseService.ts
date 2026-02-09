package services;

import firebase from 'firebase/app';
import 'firebase/firestore';
import { Observable } from 'rxjs';
import { Note } from '../models/Note';
import { Snackbar } from 'some-snackbar-library';

export class DatabaseService {
    private static notesRef: firebase.firestore.CollectionReference;

    static initialize(uid: string): void {
        this.notesRef = firebase.firestore().collection('users').doc(uid).collection('notes');
    }

    static getNotesStream(): Observable<Note[]> {
        return new Observable<Note[]>(observer => {
            const unsubscribe = this.notesRef.onSnapshot(snapshot => {
                const notes: Note[] = [];
                snapshot.forEach(doc => {
                    notes.push({ id: doc.id, ...doc.data() } as Note);
                });
                observer.next(notes);
            });
            return () => unsubscribe();
        });
    }

    static async addNote(note: Note, context: BuildContext): Promise<void> {
        try {
            await this.notesRef.add(note);
            Snackbar.show('Note added successfully');
        } catch (error) {
            console.error('Error adding note: ', error);
        }
    }

    static async deleteNoteById(documentId: string): Promise<void> {
        try {
            await this.notesRef.doc(documentId).delete();
        } catch (error) {
            console.error('Error deleting note: ', error);
        }
    }

    static async updateNoteById(documentId: string, note: Note): Promise<void> {
        try {
            await this.notesRef.doc(documentId).update({ title: note.title });
        } catch (error) {
            console.error('Error updating note: ', error);
        }
    }
}