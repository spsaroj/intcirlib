"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiter = exports.MemoryStore = void 0;
const logger_1 = require("../logger");
class MemoryStore {
    constructor() {
        this.hits = new Map();
    }
    async incr(key) {
        const record = this.hits.get(key);
        const now = Date.now();
        if (record && record.expiresAt > now) {
            record.count++;
            return record.count;
        }
        this.hits.set(key, { count: 1, expiresAt: now + 60000 }); // Default 1 min window if not managed by caller
        return 1;
    }
    async reset(key) {
        this.hits.delete(key);
    }
}
exports.MemoryStore = MemoryStore;
class RateLimiter {
    constructor(config, store) {
        this.config = config;
        this.store = store || new MemoryStore();
    }
    async check(key) {
        const current = await this.store.incr(key);
        if (current > this.config.max) {
            logger_1.logger.warn(`Rate limit exceeded for key: ${key}`);
            return false;
        }
        return true;
    }
}
exports.RateLimiter = RateLimiter;
//# sourceMappingURL=index.js.map