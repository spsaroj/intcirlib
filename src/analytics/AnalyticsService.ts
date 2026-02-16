import { PostHogWrapper } from './PostHogWrapper';

export class AnalyticsService {
    private posthog: PostHogWrapper;

    constructor(posthogApiKey: string, posthogHost?: string) {
        this.posthog = new PostHogWrapper(posthogApiKey, posthogHost);
    }

    trackEvent(event: string, userId: string, data?: Record<string, any>): void {
        this.posthog.capture(event, userId, data);
    }

    identifyUser(userId: string, traits?: Record<string, any>): void {
        this.posthog.identify(userId, traits);
    }

    async close(): Promise<void> {
        await this.posthog.shutdown();
    }
}
