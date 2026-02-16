/**
 * Formats a date to ISO string (YYYY-MM-DDTHH:mm:ss.sssZ).
 * @param date - The date to format. Defaults to now.
 * @returns The formatted date string.
 */
export const toISOString = (date: Date = new Date()): string => {
    return date.toISOString();
};

/**
 * Adds a specified number of days to a date.
 * @param date - The source date.
 * @param days - The number of days to add.
 * @returns A new Date object.
 */
export const addDays = (date: Date, days: number): Date => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};

/**
 * Checks if a date is in the past.
 * @param date - The date to check.
 * @returns True if the date is in the past, false otherwise.
 */
export const isPast = (date: Date): boolean => {
    return date.getTime() < Date.now();
};

/**
 * Returns the current timestamp in milliseconds.
 * @returns Current timestamp.
 */
export const now = (): number => {
    return Date.now();
};
