"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deepMerge = exports.safeParseJSON = exports.sleep = void 0;
/**
 * Pauses execution for a specified number of milliseconds.
 * @param ms - The number of milliseconds to sleep.
 */
const sleep = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};
exports.sleep = sleep;
/**
 * Safely parses a JSON string. Returns null if parsing fails.
 * @param json - The JSON string to parse.
 * @returns The parsed object or null.
 */
const safeParseJSON = (json) => {
    try {
        return JSON.parse(json);
    }
    catch {
        return null;
    }
};
exports.safeParseJSON = safeParseJSON;
/**
 * Deep merges two objects.
 * Note: simplistic implementation, for complex cases consider lodash.merge
 * @param target - The target object.
 * @param source - The source object.
 * @returns The merged object.
 */
const deepMerge = (target, source) => {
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
            }
            else {
                output[key] = (0, exports.deepMerge)(target[key], source[key]);
            }
        }
        else {
            Object.assign(output, { [key]: source[key] });
        }
    });
    return output;
};
exports.deepMerge = deepMerge;
//# sourceMappingURL=common.js.map