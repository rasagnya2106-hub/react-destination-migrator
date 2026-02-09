package components;

import React, { useEffect, useState } from 'react';
import DatabaseService from '../services/DatabaseService';

const NoteList: React.FC = () => {
    const [notes, setNotes] = useState([]);

    useEffect(() => {
        const unsubscribe = DatabaseService.subscribeToNotes((newNotes) => {
            setNotes(newNotes);
        });
        return () => unsubscribe();
    }, []);

    const handleDelete = (id: string) => {
        DatabaseService.deleteNoteById(id);
    };

    return (
        <div>
            <h1>Notes</h1>
            <ul>
                {notes.map(note => (
                    <li key={note.id}>
                        <span>{note.title}</span>
                        <button onClick={() => handleDelete(note.id)}>Delete</button>
                        <button>Edit</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NoteList;