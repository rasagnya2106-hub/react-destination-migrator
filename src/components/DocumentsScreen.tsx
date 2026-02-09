package components;

import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, TextInput } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { uploadDocument } from '../services/documentService';

const DocumentsScreen = () => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchDocuments = async () => {
        setLoading(true);
        // Fetch documents from backend or Firebase
        const fetchedDocuments = await getDocumentsFromService();
        setDocuments(fetchedDocuments);
        setLoading(false);
    };

    const handleUpload = async () => {
        const result = await DocumentPicker.getDocumentAsync({});
        if (result.type === 'success') {
            await uploadDocument(result);
            fetchDocuments();
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, []);

    return (
        <View>
            <Text>Documents</Text>
            <Button title="Upload Document" onPress={handleUpload} />
            {loading ? (
                <Text>Loading...</Text>
            ) : (
                <FlatList
                    data={documents}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <Text>{item.name}</Text>}
                />
            )}
        </View>
    );
};

export default DocumentsScreen;