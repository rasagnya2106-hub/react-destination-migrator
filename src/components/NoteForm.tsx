package components;

import React, { useState, useEffect } from 'react';
import DatabaseService from '../services/DatabaseService';

const NoteForm = ({ existingNote, refreshNoteList }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [message, setMessage] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (existingNote) {
            setTitle(existingNote.title);
            setContent(existingNote.content);
            setIsEditing(true);
        }
    }, [existingNote]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await DatabaseService.updateNoteById(existingNote.id, { title, content });
                setMessage('Note updated successfully!');
            } else {
                await DatabaseService.addNote({ title, content });
                setMessage('Note added successfully!');
            }
            refreshNoteList();
            setTitle('');
            setContent('');
            setIsEditing(false);
        } catch (error) {
            setMessage('Error occurred: ' + error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                required
            />
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Content"
                required
            />
            <button type="submit">{isEditing ? 'Update Note' : 'Add Note'}</button>
            {message && <p>{message}</p>}
        </form>
    );
};

export default NoteForm;