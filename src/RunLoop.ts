package src;

import { FlutterEngine } from './FlutterEngine';

export class RunLoop {
    private flutterInstances: Set<FlutterEngine>;
    private isRunning: boolean;

    constructor() {
        this.isRunning = true;
        this.flutterInstances = new Set<FlutterEngine>();
    }

    public run(): void {
        const loop = () => {
            if (!this.isRunning) return;
            this.processFlutterMessages();
            const processingDuration = this.CalculateWaitDuration();
            const nextEventTime = this.CalculateNextEventTime(processingDuration);
            setTimeout(loop, nextEventTime);
        };
        loop();
    }

    public registerFlutterInstance(instance: FlutterEngine): void {
        if (!instance) {
            console.error('Invalid FlutterEngine instance.');
            return;
        }
        if (!this.flutterInstances.has(instance)) {
            this.flutterInstances.add(instance);
        }
    }

    public unregisterFlutterInstance(instance: FlutterEngine): void {
        if (this.flutterInstances.has(instance)) {
            this.flutterInstances.delete(instance);
        } else {
            console.error('FlutterEngine instance not found.');
        }
    }

    private processFlutterMessages(): void {
        const startTime = Date.now();
        this.flutterInstances.forEach(instance => {
            instance.processMessages();
        });
        const processingDuration = Date.now() - startTime;
        this.CalculateNextEventTime(processingDuration);
    }

    private CalculateWaitDuration(): number {
        return 100; // Example wait duration
    }

    private CalculateNextEventTime(processingDuration: number): number {
        return Math.max(0, 100 - processingDuration); // Example calculation
    }

    public destructor(): void {
        this.isRunning = false;
        this.flutterInstances.clear();
    }
}