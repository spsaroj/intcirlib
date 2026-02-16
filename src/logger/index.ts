import pino from 'pino';

const isDev = process.env.NODE_ENV === 'development';

/**
 * Pino Logger Configuration.
 * Formats logs for readability in development, JSON in production.
 */
export const logger = pino({
    level: process.env.LOG_LEVEL || 'info',
    transport: isDev
        ? {
            target: 'pino-pretty',
            options: {
                colorize: true,
                translateTime: 'SYS:standard',
            },
        }
        : undefined,
    base: {
        service: process.env.SERVICE_NAME || 'library-service',
    },
});

export type Logger = pino.Logger;
