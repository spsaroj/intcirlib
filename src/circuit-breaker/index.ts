import { logger } from '../logger';

enum CircuitState {
    CLOSED,
    OPEN,
    HALF_OPEN,
}

interface CircuitBreakerConfig {
    failureThreshold: number;
    recoveryTimeout: number;
}

export class CircuitBreaker {
    private state: CircuitState = CircuitState.CLOSED;
    private failureCount: number = 0;
    private lastFailureTime: number = 0;
    private config: CircuitBreakerConfig;

    constructor(config: CircuitBreakerConfig) {
        this.config = config;
    }

    async execute<T>(action: () => Promise<T>): Promise<T> {
        if (this.state === CircuitState.OPEN) {
            if (Date.now() - this.lastFailureTime > this.config.recoveryTimeout) {
                this.state = CircuitState.HALF_OPEN;
            } else {
                throw new Error('Circuit is OPEN');
            }
        }

        try {
            const result = await action();
            if (this.state === CircuitState.HALF_OPEN) {
                this.reset();
            }
            return result;
        } catch (error) {
            this.recordFailure();
            throw error;
        }
    }

    private recordFailure() {
        this.failureCount++;
        this.lastFailureTime = Date.now();

        if (this.state === CircuitState.HALF_OPEN || this.failureCount >= this.config.failureThreshold) {
            this.state = CircuitState.OPEN;
            logger.error('Circuit Breaker changed to OPEN state');
        }
    }

    private reset() {
        this.state = CircuitState.CLOSED;
        this.failureCount = 0;
        this.lastFailureTime = 0;
        logger.info('Circuit Breaker changed to CLOSED state');
    }
}
