package src

export interface PluginConfig {
    name: string;
    register: (engine: any) => void;
}

export function registerPlugins(engine: any, plugins: PluginConfig[]): void {
    plugins.forEach(plugin => {
        plugin.register(engine);
    });
}