package utils;

let cleanupFunctions: Array<() => void> = [];

export function registerCleanupFunction(fn: () => void): void {
    cleanupFunctions.push(fn);
}

export function uninitializeResources(): void {
    cleanupFunctions.forEach(fn => fn());
    cleanupFunctions = [];
}

process.on('exit', uninitializeResources);
process.on('SIGINT', () => {
    uninitializeResources();
    process.exit();
});
process.on('SIGTERM', () => {
    uninitializeResources();
    process.exit();
});