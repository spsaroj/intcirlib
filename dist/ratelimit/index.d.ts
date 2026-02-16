interface RateLimitConfig {
    windowMs: number;
    max: number;
}
interface RateLimitStore {
    incr(key: string): Promise<number>;
    reset(key: string): Promise<void>;
}
export declare class MemoryStore implements RateLimitStore {
    private hits;
    incr(key: string): Promise<number>;
    reset(key: string): Promise<void>;
}
export declare class RateLimiter {
    private config;
    private store;
    constructor(config: RateLimitConfig, store?: RateLimitStore);
    check(key: string): Promise<boolean>;
}
export {};
