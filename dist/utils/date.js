"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.now = exports.isPast = exports.addDays = exports.toISOString = void 0;
/**
 * Formats a date to ISO string (YYYY-MM-DDTHH:mm:ss.sssZ).
 * @param date - The date to format. Defaults to now.
 * @returns The formatted date string.
 */
const toISOString = (date = new Date()) => {
    return date.toISOString();
};
exports.toISOString = toISOString;
/**
 * Adds a specified number of days to a date.
 * @param date - The source date.
 * @param days - The number of days to add.
 * @returns A new Date object.
 */
const addDays = (date, days) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};
exports.addDays = addDays;
/**
 * Checks if a date is in the past.
 * @param date - The date to check.
 * @returns True if the date is in the past, false otherwise.
 */
const isPast = (date) => {
    return date.getTime() < Date.now();
};
exports.isPast = isPast;
/**
 * Returns the current timestamp in milliseconds.
 * @returns Current timestamp.
 */
const now = () => {
    return Date.now();
};
exports.now = now;
//# sourceMappingURL=date.js.map