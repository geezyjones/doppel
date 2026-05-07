import { Context, Next } from 'hono';

/**
 * Validate request body has required fields
 */
export function validateBody(requiredFields: string[]) {
  return async (c: Context, next: Next) => {
    if (['POST', 'PUT', 'PATCH'].includes(c.req.method)) {
      try {
        const body = await c.req.json();

        const missing = requiredFields.filter((field) => !(field in body));

        if (missing.length > 0) {
          return c.json(
            {
              error: `Missing required fields: ${missing.join(', ')}`,
            },
            400
          );
        }

        c.set('body', body);
      } catch (error) {
        return c.json({ error: 'Invalid JSON body' }, 400);
      }
    }

    await next();
  };
}

/**
 * Validate query parameters
 */
export function validateQuery(requiredParams: string[]) {
  return async (c: Context, next: Next) => {
    const missing = requiredParams.filter((param) => !c.req.query(param));

    if (missing.length > 0) {
      return c.json(
        {
          error: `Missing required query parameters: ${missing.join(', ')}`,
        },
        400
      );
    }

    await next();
  };
}

/**
 * Validate UUID format
 */
export function isValidUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
