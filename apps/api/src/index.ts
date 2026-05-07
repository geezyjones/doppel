import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { serve } from '@hono/node-server';

import { healthRoutes } from './routes/health';
import { profileRoutes } from './routes/profiles';
import { matchRoutes } from './routes/matches';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use(
  '*',
  cors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
  })
);

// Routes
app.route('/health', healthRoutes);
app.route('/api/profiles', profileRoutes);
app.route('/api/matches', matchRoutes);

// Root endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Doppel API Server',
    version: '0.1.0',
    endpoints: {
      health: '/health',
      profiles: '/api/profiles',
      matches: '/api/matches',
    },
  });
});

// 404 handler
app.notFound((c) => {
  return c.json({ error: 'Not Found' }, 404);
});

const port = parseInt(process.env.PORT || '3001');
console.log(`🚀 Doppel API running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});
