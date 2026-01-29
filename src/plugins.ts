package src;

import { PluginA } from 'plugin-a';
import { PluginB } from 'plugin-b';
import { CustomComponent } from './components/CustomComponent';

export function registerPlugins() {
    PluginA.initialize();
    PluginB.initialize();
    CustomComponent.initialize();
}