export declare class AnalyticsService {
    private posthog;
    constructor(posthogApiKey: string, posthogHost?: string);
    trackEvent(event: string, userId: string, data?: Record<string, any>): void;
    identifyUser(userId: string, traits?: Record<string, any>): void;
    close(): Promise<void>;
}
