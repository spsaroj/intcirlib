Follow the instructions below:

1. This is a library consisting of code libraries that will be hosted from my local vps.
2. This library is a backend project made using Pure TypeScript.
3. The code libraries will be used by other projects.
4. The code will also have a typed APIs + README + typedoc for documentation.
5. Basically libraries as in code libraries.
6. The list of services that I will be using is as follows:
   - Posthog wrapper.
   - Analytics Wrapper.
   - pino wrapper for logging.
   - Fetch wrapper that does Base URL config, Retry logic, Timeout handling, Standardized error transformation, Interceptors, Auto requestId propagation.
   - Error Handling Service for standardized error system.
   - Validation service like zod.
   - Standard API response formatter.
   - Utility Service like sleep(), safeParseJSON(), generateUUID(), date utilities, deepMerge().
   - Other advanced things like Rate limit helper, Circuit breaker, Retry strategy module, Caching abstraction (Redis adapter), Feature flag wrapper.