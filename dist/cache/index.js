"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisCacheAdapter = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
const logger_1 = require("../logger");
class RedisCacheAdapter {
    constructor(redisUrl) {
        this.redis = new ioredis_1.default(redisUrl, {
            lazyConnect: true,
            retryStrategy: (times) => Math.min(times * 50, 2000),
        });
        this.redis.on('error', (err) => {
            logger_1.logger.error({ err }, 'Redis Client Error');
        });
    }
    async connect() {
        try {
            await this.redis.connect();
        }
        catch (error) {
            logger_1.logger.error({ error }, 'Failed to connect to Redis');
        }
    }
    async get(key) {
        const data = await this.redis.get(key);
        if (!data)
            return null;
        try {
            return JSON.parse(data);
        }
        catch {
            return data;
        }
    }
    async set(key, value, ttlSeconds) {
        const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
        if (ttlSeconds) {
            await this.redis.set(key, stringValue, 'EX', ttlSeconds);
        }
        else {
            await this.redis.set(key, stringValue);
        }
    }
    async del(key) {
        await this.redis.del(key);
    }
    async disconnect() {
        await this.redis.quit();
    }
}
exports.RedisCacheAdapter = RedisCacheAdapter;
//# sourceMappingURL=index.js.map