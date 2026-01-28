package src;

import { useEffect, useRef } from 'react';
import { FlutterEngine, registerPlugins } from 'flutter-engine';

export function useFlutterController(width: number, height: number) {
    const flutterEngineRef = useRef<FlutterEngine | null>(null);

    useEffect(() => {
        const flutterEngine = new FlutterEngine(width, height);
        flutterEngineRef.current = flutterEngine;
        registerPlugins(flutterEngine);

        return () => {
            flutterEngine.dispose();
            flutterEngineRef.current = null;
        };
    }, [width, height]);

    return flutterEngineRef.current;
}