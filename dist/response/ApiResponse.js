"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponse = void 0;
class ApiResponse {
    /**
     * Creates a success response.
     * @param data - The data payload.
     * @param message - Optional success message.
     * @returns Formatted success response.
     */
    static success(data, message = 'Success') {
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
    static error(message, error) {
        return {
            success: false,
            message,
            error,
        };
    }
}
exports.ApiResponse = ApiResponse;
//# sourceMappingURL=ApiResponse.js.map