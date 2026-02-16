"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FetchClient = void 0;
const uuid_1 = require("../utils/uuid");
const AppError_1 = require("../errors/AppError");
const logger_1 = require("../logger");
class FetchClient {
    constructor(config = {}) {
        this.requestInterceptors = [];
        this.responseInterceptors = [];
        this.baseUrl = config.baseUrl || '';
        this.defaultTimeout = config.timeout || 5000;
        this.defaultRetries = config.retries || 0;
        this.defaultRetryDelay = config.retryDelay || 1000;
        this.defaultHeaders = config.headers || {};
        // Add default request ID interceptor
        this.addRequestInterceptor((config) => {
            if (!config.headers)
                config.headers = {};
            if (!config.headers['X-Request-ID']) {
                config.headers['X-Request-ID'] = (0, uuid_1.generateUUID)();
            }
            return config;
        });
    }
    addRequestInterceptor(interceptor) {
        this.requestInterceptors.push(interceptor);
    }
    addResponseInterceptor(interceptor) {
        this.responseInterceptors.push(interceptor);
    }
    async delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    async request(url, config = {}) {
        const fullUrl = this.baseUrl + url;
        let mergedConfig = {
            ...config,
            headers: { ...this.defaultHeaders, ...config.headers },
            timeout: config.timeout ?? this.defaultTimeout,
            retries: config.retries ?? this.defaultRetries,
            retryDelay: config.retryDelay ?? this.defaultRetryDelay,
        };
        // Apply request interceptors
        for (const interceptor of this.requestInterceptors) {
            mergedConfig = await interceptor(mergedConfig);
        }
        let attempt = 0;
        while (attempt <= (mergedConfig.retries || 0)) {
            const controller = new AbortController();
            const id = setTimeout(() => controller.abort(), mergedConfig.timeout);
            try {
                let response = await fetch(fullUrl, {
                    ...mergedConfig,
                    signal: controller.signal,
                });
                clearTimeout(id);
                // Apply response interceptors
                for (const interceptor of this.responseInterceptors) {
                    response = await interceptor(response);
                }
                if (!response.ok) {
                    const errorBody = await response.text();
                    throw new AppError_1.AppError(`HTTP Error ${response.status}: ${response.statusText}`, response.status, true, 'HTTP_ERROR');
                }
                // Try to parse JSON, fallback to text if valid JSON is not returned
                const contentType = response.headers.get('content-type');
                if (contentType && contentType.includes('application/json')) {
                    return await response.json();
                }
                return (await response.text());
            }
            catch (error) {
                clearTimeout(id);
                const isLastAttempt = attempt === (mergedConfig.retries || 0);
                if (isLastAttempt) {
                    // Enhanced error handling
                    if (error.name === 'AbortError') {
                        throw new AppError_1.AppError('Request timeout', 408, true, 'TIMEOUT');
                    }
                    if (error instanceof AppError_1.AppError) {
                        throw error;
                    }
                    throw new AppError_1.AppError(error.message || 'Network request failed', 500, true, 'NETWORK_ERROR');
                }
                logger_1.logger.warn(`Request failed, retrying... (${attempt + 1}/${mergedConfig.retries})`);
                await this.delay(mergedConfig.retryDelay || 1000);
                attempt++;
            }
        }
        throw new AppError_1.AppError('Request failed after retries', 500);
    }
    get(url, config) {
        return this.request(url, { ...config, method: 'GET' });
    }
    post(url, body, config) {
        return this.request(url, {
            ...config,
            method: 'POST',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...config?.headers
            }
        });
    }
    put(url, body, config) {
        return this.request(url, {
            ...config,
            method: 'PUT',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...config?.headers
            }
        });
    }
    delete(url, config) {
        return this.request(url, { ...config, method: 'DELETE' });
    }
    patch(url, body, config) {
        return this.request(url, {
            ...config,
            method: 'PATCH',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...config?.headers
            }
        });
    }
}
exports.FetchClient = FetchClient;
//# sourceMappingURL=FetchClient.js.map