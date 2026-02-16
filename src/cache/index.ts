import Redis from 'ioredis';
import { logger } from '../logger';

export interface CacheService {
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: any, ttlSeconds?: number): Promise<void>;
    del(key: string): Promise<void>;
}

export class RedisCacheAdapter implements CacheService {
    private redis: Redis;

    constructor(redisUrl: string) {
        this.redis = new Redis(redisUrl, {
            lazyConnect: true,
            retryStrategy: (times) => Math.min(times * 50, 2000),
        });

        this.redis.on('error', (err) => {
            logger.error({ err }, 'Redis Client Error');
        });
    }

    async connect(): Promise<void> {
        try {
            await this.redis.connect();
        } catch (error) {
            logger.error({ error }, 'Failed to connect to Redis');
        }
    }

    async get<T>(key: string): Promise<T | null> {
        const data = await this.redis.get(key);
        if (!data) return null;
        try {
            return JSON.parse(data) as T;
        } catch {
            return data as unknown as T;
        }
    }

    async set(key: string, value: any, ttlSeconds?: number): Promise<void> {
        const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
        if (ttlSeconds) {
            await this.redis.set(key, stringValue, 'EX', ttlSeconds);
        } else {
            await this.redis.set(key, stringValue);
        }
    }

    async del(key: string): Promise<void> {
        await this.redis.del(key);
    }

    async disconnect(): Promise<void> {
        await this.redis.quit();
    }
}
