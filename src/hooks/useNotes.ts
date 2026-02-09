package hooks

import { useEffect, useState } from 'react';
import { notesService } from '../services/notesService';

const useNotes = (uid) => {
    const [notes, setNotes] = useState([]);

    useEffect(() => {
        const updateNotesRef = async () => {
            const fetchedNotes = await notesService.getNotes(uid);
            setNotes(fetchedNotes);
        };
        updateNotesRef();
    }, [uid]);

    const addNote = async (note) => {
        const newNote = await notesService.addNote(uid, note);
        setNotes((prevNotes) => [...prevNotes, newNote]);
    };

    const deleteNote = async (noteId) => {
        await notesService.deleteNote(uid, noteId);
        setNotes((prevNotes) => prevNotes.filter(note => note.id !== noteId));
    };

    const updateNote = async (noteId, updatedContent) => {
        const updatedNote = await notesService.updateNote(uid, noteId, updatedContent);
        setNotes((prevNotes) => prevNotes.map(note => (note.id === noteId ? updatedNote : note)));
    };

    return { notes, addNote, deleteNote, updateNote };
};

export default useNotes;