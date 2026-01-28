package components

import React, { useEffect, useRef } from 'react';

class RunLoop {
    private running: boolean = false;
    private eventQueue: Function[] = [];

    start() {
        this.running = true;
        this.processEvents();
    }

    stop() {
        this.running = false;
    }

    registerEvent(event: Function) {
        this.eventQueue.push(event);
    }

    private processEvents() {
        if (!this.running) return;
        while (this.eventQueue.length > 0) {
            const event = this.eventQueue.shift();
            if (event) event();
        }
        requestAnimationFrame(() => this.processEvents());
    }
}

const RunLoopComponent: React.FC = () => {
    const runLoopRef = useRef<RunLoop | null>(null);

    useEffect(() => {
        runLoopRef.current = new RunLoop();
        runLoopRef.current.start();

        return () => {
            runLoopRef.current?.stop();
        };
    }, []);

    return null;
};

export default RunLoopComponent;