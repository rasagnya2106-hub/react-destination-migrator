package src.components;

import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase'; // Adjust the import according to your firebase configuration
import { collection, onSnapshot, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { CircularProgress, Button, Fab } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { DropzoneArea } from 'material-ui-dropzone';

const ImageGallery = () => {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'images'), (snapshot) => {
            const imageList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setImages(imageList);
        }, (error) => {
            setError(error);
        });

        return () => unsubscribe();
    }, []);

    const handleImageUpload = async (files) => {
        setLoading(true);
        try {
            for (const file of files) {
                const storageRef = ref(storage, `images/${file.name}`);
                await uploadBytes(storageRef, file);
                const url = await getDownloadURL(storageRef);
                await addDoc(collection(db, 'images'), { url });
            }
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {loading && <CircularProgress />}
            {error && <div>Error: {error.message}</div>}
            <DropzoneArea
                onChange={handleImageUpload}
                acceptedFiles={['image/*']}
                dropzoneText="Drag and drop an image here or click"
                filesLimit={10}
            />
            <div>
                {images.map(image => (
                    <img key={image.id} src={image.url} alt="Uploaded" style={{ width: '100px', height: '100px' }} />
                ))}
            </div>
            <Fab color="primary" aria-label="add" onClick={() => document.querySelector('.dropzone').click()}>
                <AddIcon />
            </Fab>
        </div>
    );
};

export default ImageGallery;