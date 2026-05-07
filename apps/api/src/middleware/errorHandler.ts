import { Context, Next } from 'hono';

export async function errorHandler(c: Context, next: Next) {
  try {
    await next();
  } catch (error) {
    console.error('Error:', error);

    const statusCode = (error as any).status || 500;
    const message = (error as any).message || 'Internal Server Error';

    return c.json(
      {
        error: message,
        status: statusCode,
        timestamp: new Date().toISOString(),
      },
      statusCode
    );
  }
}
