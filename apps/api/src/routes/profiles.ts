import { Hono } from 'hono';
import { generateMockEmbedding, normalizeEmbedding, calculateSimilarity } from '../lib/embeddings';

export const profileRoutes = new Hono();

// Mock data
const profiles = new Map([
  [
    '1',
    {
      id: '1',
      name: 'Alex Chen',
      email: 'alex@example.com',
      avatar: '👨‍🦱',
      faceVector: normalizeEmbedding(generateMockEmbedding()),
      createdAt: new Date().toISOString(),
    },
  ],
  [
    '2',
    {
      id: '2',
      name: 'Jordan Smith',
      email: 'jordan@example.com',
      avatar: '👩‍🦲',
      faceVector: normalizeEmbedding(generateMockEmbedding()),
      createdAt: new Date().toISOString(),
    },
  ],
  [
    '3',
    {
      id: '3',
      name: 'Casey Morgan',
      email: 'casey@example.com',
      avatar: '👨‍🦳',
      faceVector: normalizeEmbedding(generateMockEmbedding()),
      createdAt: new Date().toISOString(),
    },
  ],
]);

// Get all profiles
profileRoutes.get('/', (c) => {
  return c.json({
    data: Array.from(profiles.values()),
    count: profiles.size,
  });
});

// Get profile by ID
profileRoutes.get('/:id', (c) => {
  const id = c.req.param('id');
  const profile = profiles.get(id);

  if (!profile) {
    return c.json({ error: 'Profile not found' }, 404);
  }

  return c.json(profile);
});

// Create profile
profileRoutes.post('/', async (c) => {
  const body = await c.req.json();

  // Generate embedding if not provided
  const faceVector = body.faceVector || normalizeEmbedding(generateMockEmbedding());

  const newProfile = {
    id: String(profiles.size + 1),
    ...body,
    faceVector,
    createdAt: new Date().toISOString(),
  };

  profiles.set(newProfile.id, newProfile);

  return c.json(newProfile, 201);
});

// Update profile
profileRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const profile = profiles.get(id);

  if (!profile) {
    return c.json({ error: 'Profile not found' }, 404);
  }

  const updates = await c.req.json();
  const updated = { ...profile, ...updates };

  profiles.set(id, updated);

  return c.json(updated);
});

// Delete profile
profileRoutes.delete('/:id', (c) => {
  const id = c.req.param('id');

  if (!profiles.has(id)) {
    return c.json({ error: 'Profile not found' }, 404);
  }

  profiles.delete(id);

  return c.json({ success: true });
});

// Get profile similarity
profileRoutes.get('/:id/similarity/:otherId', (c) => {
  const id = c.req.param('id');
  const otherId = c.req.param('otherId');

  const profile1 = profiles.get(id);
  const profile2 = profiles.get(otherId);

  if (!profile1 || !profile2) {
    return c.json({ error: 'Profile not found' }, 404);
  }

  const similarity = calculateSimilarity(profile1.faceVector, profile2.faceVector);
  const similarityPercent = Math.round(((similarity + 1) / 2) * 100);

  return c.json({
    profile1Id: id,
    profile2Id: otherId,
    similarity,
    similarityPercent,
  });
});
