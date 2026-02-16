export declare class PostHogWrapper {
    private client;
    private enabled;
    constructor(apiKey: string, host?: string);
    capture(event: string, distinctId: string, properties?: Record<string, any>): void;
    identify(distinctId: string, properties?: Record<string, any>): void;
    shutdown(): Promise<void>;
}
