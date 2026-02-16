import { generateUUID } from '../utils/uuid';
import { AppError } from '../errors/AppError';
import { logger } from '../logger';

export interface FetchConfig {
    baseUrl?: string;
    timeout?: number;
    retries?: number;
    retryDelay?: number;
    headers?: Record<string, string>;
}

export interface RequestConfig extends RequestInit {
    timeout?: number;
    retries?: number;
    retryDelay?: number;
}

export type RequestInterceptor = (config: RequestConfig) => Promise<RequestConfig> | RequestConfig;
export type ResponseInterceptor = (response: Response) => Promise<Response> | Response;

export class FetchClient {
    private baseUrl: string;
    private defaultTimeout: number;
    private defaultRetries: number;
    private defaultRetryDelay: number;
    private defaultHeaders: Record<string, string>;

    private requestInterceptors: RequestInterceptor[] = [];
    private responseInterceptors: ResponseInterceptor[] = [];

    constructor(config: FetchConfig = {}) {
        this.baseUrl = config.baseUrl || '';
        this.defaultTimeout = config.timeout || 5000;
        this.defaultRetries = config.retries || 0;
        this.defaultRetryDelay = config.retryDelay || 1000;
        this.defaultHeaders = config.headers || {};

        // Add default request ID interceptor
        this.addRequestInterceptor((config) => {
            if (!config.headers) config.headers = {};
            if (!(config.headers as Record<string, string>)['X-Request-ID']) {
                (config.headers as Record<string, string>)['X-Request-ID'] = generateUUID();
            }
            return config;
        });
    }

    addRequestInterceptor(interceptor: RequestInterceptor) {
        this.requestInterceptors.push(interceptor);
    }

    addResponseInterceptor(interceptor: ResponseInterceptor) {
        this.responseInterceptors.push(interceptor);
    }

    private async delay(ms: number) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    async request<T>(url: string, config: RequestConfig = {}): Promise<T> {
        const fullUrl = this.baseUrl + url;
        let mergedConfig: RequestConfig = {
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
                    throw new AppError(
                        `HTTP Error ${response.status}: ${response.statusText}`,
                        response.status,
                        true,
                        'HTTP_ERROR'
                    );
                }

                // Try to parse JSON, fallback to text if valid JSON is not returned
                const contentType = response.headers.get('content-type');
                if (contentType && contentType.includes('application/json')) {
                    return await response.json();
                }
                return (await response.text()) as unknown as T;

            } catch (error: any) {
                clearTimeout(id);

                const isLastAttempt = attempt === (mergedConfig.retries || 0);
                if (isLastAttempt) {
                    // Enhanced error handling
                    if (error.name === 'AbortError') {
                        throw new AppError('Request timeout', 408, true, 'TIMEOUT');
                    }
                    if (error instanceof AppError) {
                        throw error;
                    }
                    throw new AppError(error.message || 'Network request failed', 500, true, 'NETWORK_ERROR');
                }

                logger.warn(`Request failed, retrying... (${attempt + 1}/${mergedConfig.retries})`);
                await this.delay(mergedConfig.retryDelay || 1000);
                attempt++;
            }
        }

        throw new AppError('Request failed after retries', 500);
    }

    get<T>(url: string, config?: RequestConfig) {
        return this.request<T>(url, { ...config, method: 'GET' });
    }

    post<T>(url: string, body?: any, config?: RequestConfig) {
        return this.request<T>(url, {
            ...config,
            method: 'POST',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...config?.headers
            }
        });
    }

    put<T>(url: string, body?: any, config?: RequestConfig) {
        return this.request<T>(url, {
            ...config,
            method: 'PUT',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...config?.headers
            }
        });
    }

    delete<T>(url: string, config?: RequestConfig) {
        return this.request<T>(url, { ...config, method: 'DELETE' });
    }

    patch<T>(url: string, body?: any, config?: RequestConfig) {
        return this.request<T>(url, {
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
