import { randomUUID } from 'crypto';

/**
 * Generates a UUID v4 string.
 * Uses Node.js crypto module.
 * @returns A UUID string.
 */
export const generateUUID = (): string => {
    return randomUUID();
};
