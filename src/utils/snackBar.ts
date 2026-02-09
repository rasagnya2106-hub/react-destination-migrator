package utils;

import React from 'react';
import { Snackbar, SnackbarContent } from '@mui/material';
import { useState } from 'react';

const useSnackBar = () => {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState('');

    const showSnackBar = (msg) => {
        setMessage(msg);
        setOpen(true);
        setTimeout(() => {
            setOpen(false);
        }, 3000);
    };

    const SnackBarComponent = () => (
        <Snackbar open={open} autoHideDuration={3000} onClose={() => setOpen(false)}>
            <SnackbarContent message={message} />
        </Snackbar>
    );

    return { showSnackBar, SnackBarComponent };
};

export default useSnackBar;