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
export declare class FetchClient {
    private baseUrl;
    private defaultTimeout;
    private defaultRetries;
    private defaultRetryDelay;
    private defaultHeaders;
    private requestInterceptors;
    private responseInterceptors;
    constructor(config?: FetchConfig);
    addRequestInterceptor(interceptor: RequestInterceptor): void;
    addResponseInterceptor(interceptor: ResponseInterceptor): void;
    private delay;
    request<T>(url: string, config?: RequestConfig): Promise<T>;
    get<T>(url: string, config?: RequestConfig): Promise<T>;
    post<T>(url: string, body?: any, config?: RequestConfig): Promise<T>;
    put<T>(url: string, body?: any, config?: RequestConfig): Promise<T>;
    delete<T>(url: string, config?: RequestConfig): Promise<T>;
    patch<T>(url: string, body?: any, config?: RequestConfig): Promise<T>;
}
