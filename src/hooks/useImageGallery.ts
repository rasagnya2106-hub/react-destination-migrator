package hooks

import { useState, useEffect } from 'react';
import { FirebaseService } from '../services/FirebaseService';

const useImageGallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleImageSelection = (image) => {
        setSelectedImage(image);
    };

    const uploadImage = async (image) => {
        setLoading(true);
        try {
            await FirebaseService.upload(image);
            fetchImages();
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchImages = () => {
        setLoading(true);
        const unsubscribe = FirebaseService.fetch((fetchedImages) => {
            setImages(fetchedImages);
            setLoading(false);
        }, (err) => {
            setError(err);
            setLoading(false);
        });
        return () => unsubscribe();
    };

    useEffect(() => {
        fetchImages();
    }, []);

    return {
        selectedImage,
        images,
        loading,
        error,
        handleImageSelection,
        uploadImage,
    };
};

export default useImageGallery;