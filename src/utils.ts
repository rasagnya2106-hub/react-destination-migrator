package utils

export function calculateWaitDuration(currentTime: Date, eventTime: Date): number {
    return eventTime.getTime() - currentTime.getTime();
}

export function calculateNextEventTime(currentTime: Date, processingDuration: number): Date {
    return new Date(currentTime.getTime() + processingDuration);
}