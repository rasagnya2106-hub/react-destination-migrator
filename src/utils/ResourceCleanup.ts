package utils;

class ResourceCleanup {
    static uninitialize() {
        console.clear();
        // Additional resource cleanup logic can be added here
    }
}

process.on('exit', () => {
    ResourceCleanup.uninitialize();
});