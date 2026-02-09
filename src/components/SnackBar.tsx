package components;

import React, { useState, useEffect } from 'react';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert, { AlertProps } from '@mui/material/Alert';

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const SnackBar: React.FC<{ content: string; open: boolean; onClose: () => void }> = ({ content, open, onClose }) => {
    return (
        <Snackbar open={open} autoHideDuration={6000} onClose={onClose}>
            <Alert onClose={onClose} severity={content.includes('error') ? 'error' : 'success'}>
                {content}
            </Alert>
        </Snackbar>
    );
};

const useSnackBar = () => {
    const [snackBarOpen, setSnackBarOpen] = useState(false);
    const [snackBarContent, setSnackBarContent] = useState('');

    const showSnackBar = (message: string) => {
        setSnackBarContent(message);
        setSnackBarOpen(true);
    };

    const handleClose = () => {
        setSnackBarOpen(false);
    };

    useEffect(() => {
        if (snackBarOpen) {
            const timer = setTimeout(() => {
                setSnackBarOpen(false);
            }, 6000);
            return () => clearTimeout(timer);
        }
    }, [snackBarOpen]);

    return { showSnackBar, SnackBarComponent: <SnackBar content={snackBarContent} open={snackBarOpen} onClose={handleClose} /> };
};

export { useSnackBar };