import pino from 'pino';
/**
 * Pino Logger Configuration.
 * Formats logs for readability in development, JSON in production.
 */
export declare const logger: pino.Logger<never, boolean>;
export type Logger = pino.Logger;
