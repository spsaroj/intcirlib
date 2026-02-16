import { PostHog } from 'posthog-node';
import { logger } from '../logger';

export class PostHogWrapper {
    private client: PostHog | null = null;
    private enabled: boolean = false;

    constructor(apiKey: string, host: string = 'https://app.posthog.com') {
        if (apiKey) {
            this.client = new PostHog(apiKey, { host });
            this.enabled = true;
        } else {
            logger.warn('PostHog API Key not provided. Analytics disabled.');
        }
    }

    capture(event: string, distinctId: string, properties?: Record<string, any>): void {
        if (!this.enabled || !this.client) return;

        try {
            this.client.capture({
                distinctId,
                event,
                properties,
            });
        } catch (error) {
            logger.error({ error }, 'Failed to capture PostHog event');
        }
    }

    identify(distinctId: string, properties?: Record<string, any>): void {
        if (!this.enabled || !this.client) return;

        try {
            this.client.identify({
                distinctId,
                properties,
            });
        } catch (error) {
            logger.error({ error }, 'Failed to identify PostHog user');
        }
    }

    async shutdown(): Promise<void> {
        if (this.client) {
            await this.client.shutdown();
        }
    }

    // --- Advanced Features ---

    /**
     * Checks if a feature flag is enabled for a user.
     * Useful for A/B Testing and Feature Gates.
     */
    async isFeatureEnabled(key: string, distinctId: string, groups?: Record<string, string>): Promise<boolean> {
        if (!this.enabled || !this.client) return false;
        try {
            const isEnabled = await this.client.isFeatureEnabled(key, distinctId, { groups });
            return isEnabled === true;
        } catch (error) {
            logger.error({ error, key }, 'Failed to check feature flag');
            return false;
        }
    }

    /**
     * Gets the value of a feature flag (e.g., for multivariate A/B testing).
     */
    async getFeatureFlag(key: string, distinctId: string, groups?: Record<string, string>): Promise<boolean | string | undefined> {
        if (!this.enabled || !this.client) return undefined;
        try {
            return await this.client.getFeatureFlag(key, distinctId, { groups });
        } catch (error) {
            logger.error({ error, key }, 'Failed to get feature flag value');
            return undefined;
        }
    }

    /**
     * Link a user to a group (e.g. Organization, Company).
     * Essential for B2B analytics.
     */
    groupIdentify(groupType: string, groupKey: string, groupProperties?: Record<string, any>): void {
        if (!this.enabled || !this.client) return;
        try {
            this.client.groupIdentify({
                groupType,
                groupKey,
                properties: groupProperties,
            });
        } catch (error) {
            logger.error({ error }, 'Failed to identify group');
        }
    }

    /**
     * Captures a pageview event (Web Analytics).
     * Note: Typically handled by frontend SDKs, but useful for server-side rendering or API-based tracking.
     */
    trackPageView(distinctId: string, currentUrl: string, properties?: Record<string, any>): void {
        this.capture('$pageview', distinctId, {
            $current_url: currentUrl,
            ...properties
        });
    }

    /**
     * Aliases a user to another ID.
     * Useful when an anonymous user signs up and gets a real ID.
     */
    alias(distinctId: string, alias: string): void {
        if (!this.enabled || !this.client) return;
        try {
            this.client.alias({
                distinctId,
                alias,
            });
        } catch (error) {
            logger.error({ error }, 'Failed to alias user');
        }
    }

    /**
     * Force flush events to PostHog.
     */
    async flush(): Promise<void> {
        if (this.client) {
            await this.client.flush();
        }
    }
}
