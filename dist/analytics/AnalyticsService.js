"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const PostHogWrapper_1 = require("./PostHogWrapper");
class AnalyticsService {
    constructor(posthogApiKey, posthogHost) {
        this.posthog = new PostHogWrapper_1.PostHogWrapper(posthogApiKey, posthogHost);
    }
    trackEvent(event, userId, data) {
        this.posthog.capture(event, userId, data);
    }
    identifyUser(userId, traits) {
        this.posthog.identify(userId, traits);
    }
    async close() {
        await this.posthog.shutdown();
    }
}
exports.AnalyticsService = AnalyticsService;
//# sourceMappingURL=AnalyticsService.js.map