package components;

import React, { useEffect, useState } from 'react';

const MyNotes: React.FC = () => {
    const [notes, setNotes] = useState<string[]>([]);
    
    useEffect(() => {
        const fetchNotes = async () => {
            const response = await fetch('/api/notes');
            const data = await response.json();
            setNotes(data);
        };
        fetchNotes();
    }, []);

    return (
        <div>
            <h1>My Notes</h1>
            <ul>
                {notes.map((note, index) => (
                    <li key={index}>{note}</li>
                ))}
            </ul>
        </div>
    );
};

export default MyNotes;