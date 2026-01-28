package src;

class FlutterEngine {
    private boolean instanceExists;
    private long processingDuration;

    public FlutterEngine() {
        this.instanceExists = true;
        this.processingDuration = 0;
    }

    public long processMessage(String message) throws IllegalArgumentException {
        if (message == null || message.isEmpty()) {
            throw new IllegalArgumentException("Message cannot be null or empty");
        }
        long startTime = System.currentTimeMillis();
        // Simulate message processing
        try {
            Thread.sleep(100); // Simulating processing time
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        processingDuration = System.currentTimeMillis() - startTime;
        return processingDuration;
    }

    public void removeInstance() throws IllegalStateException {
        if (!instanceExists) {
            throw new IllegalStateException("Instance does not exist");
        }
        instanceExists = false;
    }

    public boolean isInstanceExists() {
        return instanceExists;
    }

    public long getProcessingDuration() {
        return processingDuration;
    }
}