import { PostHogWrapper } from '../analytics/PostHogWrapper';
import { FeatureFlagProvider } from './index';

export class PostHogFeatureFlagProvider implements FeatureFlagProvider {
    private posthog: PostHogWrapper;

    constructor(posthog: PostHogWrapper) {
        this.posthog = posthog;
    }

    async isEnabled(key: string, userId?: string): Promise<boolean> {
        if (!userId) {
            // PostHog requires a distinctId for feature flags.
            // You might want to handle anonymous users or throw/warn here.
            return false;
        }
        return this.posthog.isFeatureEnabled(key, userId);
    }
}
