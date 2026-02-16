
import {
    FetchClient,
    logger,
    sleep,
    generateUUID,
    deepMerge,
    ApiResponse
} from '../src/index';

async function main() {
    logger.info('Starting example usage...');

    // UUID
    const id = generateUUID();
    logger.info({ id }, 'Generated UUID');

    // Sleep
    logger.info('Sleeping for 100ms...');
    await sleep(100);
    logger.info('Woke up!');

    // Deep Merge
    const obj1 = { a: 1, b: { c: 2 } };
    const obj2 = { b: { d: 3 }, e: 4 };
    const merged = deepMerge(obj1, obj2);
    logger.info({ merged }, 'Deep Merged Object');

    // API Response
    const response = ApiResponse.success({ id }, 'Created successfully');
    logger.info({ response }, 'API Response');

    // Fetch Client
    // This might fail if network is down or URL is invalid, so wrapping in try/catch
    try {
        const client = new FetchClient({ baseUrl: 'https://jsonplaceholder.typicode.com' });
        logger.info('Fetching todos...');
        const todo = await client.get('/todos/1');
        logger.info({ todo }, 'Fetched Todo');
    } catch (err) {
        logger.error({ err }, 'Fetch failed');
    }
}

main().catch(err => logger.error({ err }, 'Unhandled error'));
