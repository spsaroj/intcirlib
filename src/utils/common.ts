/**
 * Pauses execution for a specified number of milliseconds.
 * @param ms - The number of milliseconds to sleep.
 */
export const sleep = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Safely parses a JSON string. Returns null if parsing fails.
 * @param json - The JSON string to parse.
 * @returns The parsed object or null.
 */
export const safeParseJSON = <T>(json: string): T | null => {
    try {
        return JSON.parse(json);
    } catch {
        return null;
    }
};

/**
 * Deep merges two objects.
 * Note: simplistic implementation, for complex cases consider lodash.merge
 * @param target - The target object.
 * @param source - The source object.
 * @returns The merged object.
 */
export const deepMerge = (target: any, source: any): any => {
    if (typeof target !== 'object' || target === null) {
        return source;
    }
    if (typeof source !== 'object' || source === null) {
        return source;
    }

    const output = { ...target };
    Object.keys(source).forEach((key) => {
        if (typeof source[key] === 'object' && source[key] !== null) {
            if (!(key in target)) {
                Object.assign(output, { [key]: source[key] });
            } else {
                output[key] = deepMerge(target[key], source[key]);
            }
        } else {
            Object.assign(output, { [key]: source[key] });
        }
    });

    return output;
};
