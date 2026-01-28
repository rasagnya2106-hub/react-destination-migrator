package utils;

import { argv } from 'process';

export function getCommandLineArgs(): string[] {
    try {
        return argv.slice(2).map(arg => Buffer.from(arg, 'utf16le').toString('utf8'));
    } catch (error) {
        console.error('Error converting command line arguments:', error);
        return [];
    }
}