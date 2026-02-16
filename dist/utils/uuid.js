"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateUUID = void 0;
const crypto_1 = require("crypto");
/**
 * Generates a UUID v4 string.
 * Uses Node.js crypto module.
 * @returns A UUID string.
 */
const generateUUID = () => {
    return (0, crypto_1.randomUUID)();
};
exports.generateUUID = generateUUID;
//# sourceMappingURL=uuid.js.map