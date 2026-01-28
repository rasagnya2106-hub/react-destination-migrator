package components;

import React, { useEffect } from 'react';

const ConsoleManager: React.FC = () => {
    useEffect(() => {
        if (!isConsoleAttached()) {
            createConsole();
        }
        redirectOutput();
    }, []);

    const isConsoleAttached = (): boolean => {
        return typeof window !== 'undefined' && window.console;
    };

    const createConsole = (): void => {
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
        window.console.log = (message: any) => {
            newConsole.innerHTML += `<div>${message}</div>`;
        };
        window.console.error = (message: any) => {
            newConsole.innerHTML += `<div style="color:red;">${message}</div>`;
        };
    };

    const redirectOutput = (): void => {
        const originalLog = console.log;
        const originalError = console.error;

        console.log = (...args: any[]) => {
            originalLog.apply(console, args);
            if (isConsoleAttached()) {
                const message = args.join(' ');
                window.console.log(message);
            }
        };

        console.error = (...args: any[]) => {
            originalError.apply(console, args);
            if (isConsoleAttached()) {
                const message = args.join(' ');
                window.console.error(message);
            }
        };
    };

    return null;
};

export default ConsoleManager;