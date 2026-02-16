/**
 * Pauses execution for a specified number of milliseconds.
 * @param ms - The number of milliseconds to sleep.
 */
export declare const sleep: (ms: number) => Promise<void>;
/**
 * Safely parses a JSON string. Returns null if parsing fails.
 * @param json - The JSON string to parse.
 * @returns The parsed object or null.
 */
export declare const safeParseJSON: <T>(json: string) => T | null;
/**
 * Deep merges two objects.
 * Note: simplistic implementation, for complex cases consider lodash.merge
 * @param target - The target object.
 * @param source - The source object.
 * @returns The merged object.
 */
export declare const deepMerge: (target: any, source: any) => any;
