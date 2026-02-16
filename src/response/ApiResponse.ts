/**
 * Standard API Response structure.
 */
export interface IApiResponse<T> {
    success: boolean;
    message?: string;
    data?: T;
    error?: any;
}

export class ApiResponse {
    /**
     * Creates a success response.
     * @param data - The data payload.
     * @param message - Optional success message.
     * @returns Formatted success response.
     */
    static success<T>(data: T, message: string = 'Success'): IApiResponse<T> {
        return {
            success: true,
            message,
            data,
        };
    }

    /**
     * Creates an error response.
     * @param message - The error message.
     * @param error - Optional detailed error object.
     * @returns Formatted error response.
     */
    static error(message: string, error?: any): IApiResponse<null> {
        return {
            success: false,
            message,
            error,
        };
    }
}
