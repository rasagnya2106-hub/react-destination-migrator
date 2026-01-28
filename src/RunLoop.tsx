package src;

import React, { useState, useEffect } from 'react';

class RunLoop {
    private isRunning: boolean;
    private flutterInstances: Set<FlutterEngine>;

    constructor() {
        this.isRunning = false;
        this.flutterInstances = new Set();
    }

    public addFlutterEngine(engine: FlutterEngine): void {
        if (this.flutterInstances.has(engine)) {
            throw new Error('FlutterEngine instance already registered.');
        }
        this.flutterInstances.add(engine);
    }

    public removeFlutterEngine(engine: FlutterEngine): void {
        if (!this.flutterInstances.has(engine)) {
            throw new Error('FlutterEngine instance not found.');
        }
        this.flutterInstances.delete(engine);
    }

    public run(): void {
        this.isRunning = true;
        const processMessages = () => {
            if (!this.isRunning) return;
            this.processWindowsMessages();
            this.processFlutterMessages();
            setTimeout(processMessages, this.calculateWaitDuration());
        };
        processMessages();
    }

    public stop(): void {
        this.isRunning = false;
    }

    private processWindowsMessages(): void {
        // Implementation for processing Windows messages
    }

    private processFlutterMessages(): void {
        this.flutterInstances.forEach(engine => {
            try {
                // Implementation for processing messages from FlutterEngine
            } catch (error) {
                console.error('Error processing Flutter messages:', error);
            }
        });
    }

    private calculateWaitDuration(): number {
        // Implementation for calculating wait duration for Flutter events
        return 100; // Example duration
    }
}

const useRunLoop = () => {
    const [runLoop] = useState(new RunLoop());

    useEffect(() => {
        runLoop.run();
        return () => {
            runLoop.stop();
        };
    }, [runLoop]);

    return runLoop;
};

export { RunLoop, useRunLoop };