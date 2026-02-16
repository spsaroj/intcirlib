"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostHogWrapper = void 0;
const posthog_node_1 = require("posthog-node");
const logger_1 = require("../logger");
class PostHogWrapper {
    constructor(apiKey, host = 'https://app.posthog.com') {
        this.client = null;
        this.enabled = false;
        if (apiKey) {
            this.client = new posthog_node_1.PostHog(apiKey, { host });
            this.enabled = true;
        }
        else {
            logger_1.logger.warn('PostHog API Key not provided. Analytics disabled.');
        }
    }
    capture(event, distinctId, properties) {
        if (!this.enabled || !this.client)
            return;
        try {
            this.client.capture({
                distinctId,
                event,
                properties,
            });
        }
        catch (error) {
            logger_1.logger.error({ error }, 'Failed to capture PostHog event');
        }
    }
    identify(distinctId, properties) {
        if (!this.enabled || !this.client)
            return;
        try {
            this.client.identify({
                distinctId,
                properties,
            });
        }
        catch (error) {
            logger_1.logger.error({ error }, 'Failed to identify PostHog user');
        }
    }
    async shutdown() {
        if (this.client) {
            await this.client.shutdown();
        }
    }
}
exports.PostHogWrapper = PostHogWrapper;
//# sourceMappingURL=PostHogWrapper.js.map