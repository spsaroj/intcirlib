"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryFeatureFlagProvider = exports.FeatureFlagService = void 0;
class FeatureFlagService {
    constructor(provider) {
        this.provider = provider;
    }
    async isEnabled(key, userId) {
        return this.provider.isEnabled(key, userId);
    }
}
exports.FeatureFlagService = FeatureFlagService;
class InMemoryFeatureFlagProvider {
    constructor(initialFlags = {}) {
        this.flags = new Map();
        Object.entries(initialFlags).forEach(([key, value]) => this.flags.set(key, value));
    }
    set(key, value) {
        this.flags.set(key, value);
    }
    async isEnabled(key) {
        return this.flags.get(key) || false;
    }
}
exports.InMemoryFeatureFlagProvider = InMemoryFeatureFlagProvider;
//# sourceMappingURL=index.js.map