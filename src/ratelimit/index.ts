import { logger } from '../logger';

interface RateLimitConfig {
    windowMs: number;
    max: number;
}

interface RateLimitStore {
    incr(key: string): Promise<number>;
    reset(key: string): Promise<void>;
}

export class MemoryStore implements RateLimitStore {
    private hits: Map<string, { count: number; expiresAt: number }> = new Map();

    async incr(key: string): Promise<number> {
        const record = this.hits.get(key);
        const now = Date.now();

        if (record && record.expiresAt > now) {
            record.count++;
            return record.count;
        }

        this.hits.set(key, { count: 1, expiresAt: now + 60000 }); // Default 1 min window if not managed by caller
        return 1;
    }

    async reset(key: string): Promise<void> {
        this.hits.delete(key);
    }
}

export class RateLimiter {
    private config: RateLimitConfig;
    private store: RateLimitStore;

    constructor(config: RateLimitConfig, store?: RateLimitStore) {
        this.config = config;
        this.store = store || new MemoryStore();
    }

    async check(key: string): Promise<boolean> {
        const current = await this.store.incr(key);
        if (current > this.config.max) {
            logger.warn(`Rate limit exceeded for key: ${key}`);
            return false;
        }
        return true;
    }
}
