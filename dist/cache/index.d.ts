export interface CacheService {
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: any, ttlSeconds?: number): Promise<void>;
    del(key: string): Promise<void>;
}
export declare class RedisCacheAdapter implements CacheService {
    private redis;
    constructor(redisUrl: string);
    connect(): Promise<void>;
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: any, ttlSeconds?: number): Promise<void>;
    del(key: string): Promise<void>;
    disconnect(): Promise<void>;
}
