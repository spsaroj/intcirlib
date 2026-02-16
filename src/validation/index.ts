import { z } from 'zod';

/**
 * Validates data against a Zod schema.
 * @param schema - The Zod schema.
 * @param data - The data to validate.
 * @returns The parsed data.
 * @throws {z.ZodError} If validation fails.
 */
export const validate = <T>(schema: z.ZodSchema<T>, data: unknown): T => {
    return schema.parse(data);
};

/**
 * Safe validates data against a Zod schema.
 * @param schema - The Zod schema.
 * @param data - The data to validate.
 * @returns An object with success boolean and data or error.
 */
export const safeValidate = <T>(schema: z.ZodSchema<T>, data: unknown) => {
    return schema.safeParse(data);
};

// Re-export zod for convenience
export { z };
