package src.components;

import { useEffect } from 'react';

const ConsoleManager = () => {
    useEffect(() => {
        if (!isConsoleAttached()) {
            createConsole();
        }
        redirectOutput();
    }, []);

    const isConsoleAttached = () => {
        return typeof window !== 'undefined' && window.console;
    };

    const createConsole = () => {
        const newConsole = document.createElement('div');
        newConsole.style.position = 'fixed';
        newConsole.style.bottom = '0';
        newConsole.style.right = '0';
        newConsole.style.width = '300px';
        newConsole.style.height = '200px';
        newConsole.style.overflow = 'auto';
        newConsole.style.backgroundColor = 'black';
        newConsole.style.color = 'white';
        newConsole.style.zIndex = '1000';
        document.body.appendChild(newConsole);
        window.console.log = (message) => {
            newConsole.innerHTML += `<div>${message}</div>`;
        };
        window.console.error = (message) => {
            newConsole.innerHTML += `<div style="color:red;">${message}</div>`;
        };
    };

    const redirectOutput = () => {
        const originalLog = console.log;
        const originalError = console.error;

        console.log = (...args) => {
            originalLog.apply(console, args);
            if (isConsoleAttached()) {
                createConsole();
            }
        };

        console.error = (...args) => {
            originalError.apply(console, args);
            if (isConsoleAttached()) {
                createConsole();
            }
        };
    };

    return null;
};

export default ConsoleManager;