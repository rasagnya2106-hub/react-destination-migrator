package src;

import { useEffect, useState } from 'react';

export const useFlutterController = () => {
    const [controller, setController] = useState(null);
    const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const initController = () => {
            const newController = {}; // Initialize your Flutter controller here
            setController(newController);
            return newController;
        };

        const handleResize = () => {
            setDimensions({ width: window.innerWidth, height: window.innerHeight });
        };

        const handleMessage = (event) => {
            // Handle custom message events here
        };

        const controllerInstance = initController();
        window.addEventListener('resize', handleResize);
        window.addEventListener('message', handleMessage);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('message', handleMessage);
            // Clean up the controller resources here
        };
    }, []);

    return { controller, dimensions };
};