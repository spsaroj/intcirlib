# Backend Library

VIBE CODED, comprehensive TypeScript library containing shared utilities and wrappers for backend services.

## Features

- **Utilities**: Common helpers for date, UUID, sleep, JSON parsing.
- **Logging**: Pino wrapper with environment-aware formatting.
- **Validation**: Zod helpers.
- **Networking**: robust `FetchClient` with retries, timeouts, and interceptors.
- **Analytics**: PostHog integration.
- **Error Handling**: Standardized `AppError` and `ApiResponse`.
- **Resilience**: Rate Limiter and Circuit Breaker.
- **Caching**: Redis adapter.
- **Feature Flags**: Feature flag service abstraction.

## Installation

```bash
npm install
```

## Usage

### Logger
```typescript
import { logger } from './src/logger';
logger.info('Hello World');
```

### Fetch Client
```typescript
import { FetchClient } from './src/http/FetchClient';
const client = new FetchClient({ baseUrl: 'https://api.example.com' });
const data = await client.get('/users');
```

## Documentation

Generate documentation using TypeDoc:

```bash
npm run docs
```
