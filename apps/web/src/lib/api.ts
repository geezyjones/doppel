import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Get all profiles
 */
export async function getProfiles() {
  const response = await apiClient.get('/api/profiles');
  return response.data;
}

/**
 * Get profile by ID
 */
export async function getProfile(id: string) {
  const response = await apiClient.get(`/api/profiles/${id}`);
  return response.data;
}

/**
 * Create profile
 */
export async function createProfile(data: {
  name: string;
  email: string;
  avatar?: string;
  faceVector?: number[];
}) {
  const response = await apiClient.post('/api/profiles', data);
  return response.data;
}

/**
 * Update profile
 */
export async function updateProfile(
  id: string,
  data: Partial<{
    name: string;
    email: string;
    avatar: string;
  }>
) {
  const response = await apiClient.put(`/api/profiles/${id}`, data);
  return response.data;
}

/**
 * Delete profile
 */
export async function deleteProfile(id: string) {
  const response = await apiClient.delete(`/api/profiles/${id}`);
  return response.data;
}

/**
 * Get profile similarity
 */
export async function getProfileSimilarity(id1: string, id2: string) {
  const response = await apiClient.get(
    `/api/profiles/${id1}/similarity/${id2}`
  );
  return response.data;
}

/**
 * Get matches for user
 */
export async function getMatches(userId: string, limit: number = 10) {
  const response = await apiClient.get(`/api/matches/${userId}`, {
    params: { limit },
  });
  return response.data;
}

/**
 * Search for matches with vector
 */
export async function searchMatches(
  faceVector: number[],
  limit: number = 10,
  threshold: number = 0.5
) {
  const response = await apiClient.post('/api/matches/search', {
    faceVector,
    limit,
    threshold,
  });
  return response.data;
}

/**
 * Get match details
 */
export async function getMatchDetails(matchId: string) {
  const response = await apiClient.get(`/api/matches/detail/${matchId}`);
  return response.data;
}

/**
 * Batch search for multiple users
 */
export async function batchSearchMatches(
  userIds: string[],
  limit: number = 5
) {
  const response = await apiClient.post('/api/matches/batch-search', {
    userIds,
    limit,
  });
  return response.data;
}

/**
 * Check API health
 */
export async function checkHealth() {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    return { status: 'error' };
  }
}

export default apiClient;
