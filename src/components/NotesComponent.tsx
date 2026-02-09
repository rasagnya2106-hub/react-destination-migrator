package components;

import React, { useState, useEffect } from 'react';
import { useNotes } from '../hooks/useNotes';

const NotesComponent = () => {
    const { notes, addNote, deleteNote, updateNote } = useNotes();
    const [newNote, setNewNote] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newNote) {
            setError('Note cannot be empty');
            return;
        }
        addNote(newNote)
            .then(() => {
                setNewNote('');
                setError('');
            })
            .catch(() => {
                setError('Failed to add note');
            });
    };

    const handleDelete = (id) => {
        deleteNote(id).catch(() => {
            setError('Failed to delete note');
        });
    };

    const handleUpdate = (id, updatedContent) => {
        updateNote(id, updatedContent).catch(() => {
            setError('Failed to update note');
        });
    };

    return (
        <div>
            <h1>Notes</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add a new note"
                />
                <button type="submit">Add Note</button>
            </form>
            <ul>
                {notes.map((note) => (
                    <li key={note.id}>
                        {note.content}
                        <button onClick={() => handleDelete(note.id)}>Delete</button>
                        <button onClick={() => handleUpdate(note.id, prompt('Update note:', note.content))}>Update</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NotesComponent;