export interface FeatureFlagProvider {
    isEnabled(key: string, userId?: string): Promise<boolean>;
}

export class FeatureFlagService {
    private provider: FeatureFlagProvider;

    constructor(provider: FeatureFlagProvider) {
        this.provider = provider;
    }

    async isEnabled(key: string, userId?: string): Promise<boolean> {
        return this.provider.isEnabled(key, userId);
    }
}

export class InMemoryFeatureFlagProvider implements FeatureFlagProvider {
    private flags: Map<string, boolean> = new Map();

    constructor(initialFlags: Record<string, boolean> = {}) {
        Object.entries(initialFlags).forEach(([key, value]) => this.flags.set(key, value));
    }

    set(key: string, value: boolean) {
        this.flags.set(key, value);
    }

    async isEnabled(key: string): Promise<boolean> {
        return this.flags.get(key) || false;
    }
}
