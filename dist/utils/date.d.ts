/**
 * Formats a date to ISO string (YYYY-MM-DDTHH:mm:ss.sssZ).
 * @param date - The date to format. Defaults to now.
 * @returns The formatted date string.
 */
export declare const toISOString: (date?: Date) => string;
/**
 * Adds a specified number of days to a date.
 * @param date - The source date.
 * @param days - The number of days to add.
 * @returns A new Date object.
 */
export declare const addDays: (date: Date, days: number) => Date;
/**
 * Checks if a date is in the past.
 * @param date - The date to check.
 * @returns True if the date is in the past, false otherwise.
 */
export declare const isPast: (date: Date) => boolean;
/**
 * Returns the current timestamp in milliseconds.
 * @returns Current timestamp.
 */
export declare const now: () => number;
