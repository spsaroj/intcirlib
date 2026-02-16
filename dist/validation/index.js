"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.z = exports.safeValidate = exports.validate = void 0;
const zod_1 = require("zod");
Object.defineProperty(exports, "z", { enumerable: true, get: function () { return zod_1.z; } });
/**
 * Validates data against a Zod schema.
 * @param schema - The Zod schema.
 * @param data - The data to validate.
 * @returns The parsed data.
 * @throws {z.ZodError} If validation fails.
 */
const validate = (schema, data) => {
    return schema.parse(data);
};
exports.validate = validate;
/**
 * Safe validates data against a Zod schema.
 * @param schema - The Zod schema.
 * @param data - The data to validate.
 * @returns An object with success boolean and data or error.
 */
const safeValidate = (schema, data) => {
    return schema.safeParse(data);
};
exports.safeValidate = safeValidate;
//# sourceMappingURL=index.js.map