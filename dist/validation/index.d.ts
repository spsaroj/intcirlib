import { z } from 'zod';
/**
 * Validates data against a Zod schema.
 * @param schema - The Zod schema.
 * @param data - The data to validate.
 * @returns The parsed data.
 * @throws {z.ZodError} If validation fails.
 */
export declare const validate: <T>(schema: z.ZodSchema<T>, data: unknown) => T;
/**
 * Safe validates data against a Zod schema.
 * @param schema - The Zod schema.
 * @param data - The data to validate.
 * @returns An object with success boolean and data or error.
 */
export declare const safeValidate: <T>(schema: z.ZodSchema<T>, data: unknown) => z.ZodSafeParseResult<T>;
export { z };
