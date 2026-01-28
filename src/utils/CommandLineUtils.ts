package utils;

import { argv } from 'process';

export function getCommandLineArgs(): string[] {
    const utf16Args = argv.slice(2).map(arg => Buffer.from(arg, 'utf16le').toString('utf8'));
    return utf16Args;
}