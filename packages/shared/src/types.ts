/**
 * Shared types for Doppel application
 */

export interface Profile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  faceVector: number[];
  createdAt: string;
  updatedAt?: string;
}

export interface Match {
  id: string;
  userId: string;
  matchedUserId: string;
  similarity: number;
  vectorDistance: number;
  createdAt: string;
}

export interface FaceVector {
  dimension: number;
  values: number[];
  metadata?: Record<string, unknown>;
}

export interface SearchQuery {
  faceVector: number[];
  limit?: number;
  threshold?: number;
}

export interface SearchResult {
  id: string;
  score: number;
  profile: Profile;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page?: number;
  pageSize?: number;
}
