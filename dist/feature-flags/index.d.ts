export interface FeatureFlagProvider {
    isEnabled(key: string, userId?: string): Promise<boolean>;
}
export declare class FeatureFlagService {
    private provider;
    constructor(provider: FeatureFlagProvider);
    isEnabled(key: string, userId?: string): Promise<boolean>;
}
export declare class InMemoryFeatureFlagProvider implements FeatureFlagProvider {
    private flags;
    constructor(initialFlags?: Record<string, boolean>);
    set(key: string, value: boolean): void;
    isEnabled(key: string): Promise<boolean>;
}
