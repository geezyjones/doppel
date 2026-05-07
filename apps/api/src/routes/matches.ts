import { Hono } from 'hono';
import { calculateSimilarity, normalizeEmbedding } from '../lib/embeddings';

export const matchRoutes = new Hono();

// Mock matches data
const mockMatches = [
  {
    id: '1',
    userId: '1',
    matchedUserId: '2',
    similarity: 0.94,
    vectorDistance: 0.06,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: '1',
    matchedUserId: '3',
    similarity: 0.89,
    vectorDistance: 0.11,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    userId: '1',
    matchedUserId: '4',
    similarity: 0.85,
    vectorDistance: 0.15,
    createdAt: new Date().toISOString(),
  },
];

// Get matches for a user
matchRoutes.get('/:userId', (c) => {
  const userId = c.req.param('userId');
  const limit = c.req.query('limit') ? parseInt(c.req.query('limit')!) : 10;

  const userMatches = mockMatches
    .filter((m) => m.userId === userId)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);

  return c.json({
    userId,
    matches: userMatches,
    count: userMatches.length,
  });
});

// Search for matches with vector
matchRoutes.post('/search', async (c) => {
  const body = await c.req.json();
  const { faceVector, limit = 10, threshold = 0.5 } = body;

  if (!faceVector) {
    return c.json({ error: 'faceVector is required' }, 400);
  }

  if (!Array.isArray(faceVector) || faceVector.length !== 128) {
    return c.json(
      { error: 'faceVector must be an array of 128 numbers' },
      400
    );
  }

  // Normalize query vector
  const normalizedQuery = normalizeEmbedding(faceVector);

  // Simulate vector search by calculating similarities
  // In production, this would query Pinecone
  const results = mockMatches
    .map((match) => ({
      ...match,
      similarity: 0.75 + Math.random() * 0.25,
    }))
    .filter((match) => match.similarity >= threshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);

  return c.json({
    query: {
      vectorDimension: faceVector.length,
      limit,
      threshold,
    },
    results,
    count: results.length,
  });
});

// Get match details
matchRoutes.get('/detail/:matchId', (c) => {
  const matchId = c.req.param('matchId');
  const match = mockMatches.find((m) => m.id === matchId);

  if (!match) {
    return c.json({ error: 'Match not found' }, 404);
  }

  return c.json(match);
});

// Batch search for multiple users
matchRoutes.post('/batch-search', async (c) => {
  const body = await c.req.json();
  const { userIds, limit = 5 } = body;

  if (!Array.isArray(userIds) || userIds.length === 0) {
    return c.json({ error: 'userIds must be a non-empty array' }, 400);
  }

  const batchResults = userIds.map((userId) => ({
    userId,
    matches: mockMatches
      .filter((m) => m.userId === userId)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, limit),
  }));

  return c.json({
    results: batchResults,
    totalUsers: userIds.length,
  });
});
