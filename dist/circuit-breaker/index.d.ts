interface CircuitBreakerConfig {
    failureThreshold: number;
    recoveryTimeout: number;
}
export declare class CircuitBreaker {
    private state;
    private failureCount;
    private lastFailureTime;
    private config;
    constructor(config: CircuitBreakerConfig);
    execute<T>(action: () => Promise<T>): Promise<T>;
    private recordFailure;
    private reset;
}
export {};
