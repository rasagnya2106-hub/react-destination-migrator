package src

class PluginRegistry {
    private plugins: Array<Function> = [];

    public registerPlugins(plugins: Array<Function>): void {
        if (!Array.isArray(plugins)) {
            throw new Error("Expected an array of plugins");
        }
        plugins.forEach(plugin => {
            if (typeof plugin !== 'function') {
                throw new Error("Each plugin must be a function");
            }
            this.plugins.push(plugin);
        });
    }

    public initializePlugins(controller: any): void {
        this.plugins.forEach(plugin => {
            try {
                plugin(controller);
            } catch (error) {
                console.error("Error initializing plugin:", error);
            }
        });
    }
}