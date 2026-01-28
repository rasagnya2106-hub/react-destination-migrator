package components

import React from 'react';
import { Button } from '@mui/material';

interface PrimaryButtonProps {
    label: string;
    onClick: () => void;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ label, onClick }) => {
    return (
        <Button variant="contained" color="primary" onClick={onClick}>
            {label}
        </Button>
    );
};

export default PrimaryButton;