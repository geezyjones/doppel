/**
 * Distance and similarity metrics for facial embeddings
 */

import { Vector } from './vectors';

/**
 * Euclidean distance (L2 distance)
 */
export function euclideanDistance(v1: Vector, v2: Vector): number {
  if (v1.getDimension() !== v2.getDimension()) {
    throw new Error('Vectors must have the same dimension');
  }

  const values1 = v1.getValues();
  const values2 = v2.getValues();

  let sum = 0;
  for (let i = 0; i < values1.length; i++) {
    const diff = values1[i] - values2[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

/**
 * Manhattan distance (L1 distance)
 */
export function manhattanDistance(v1: Vector, v2: Vector): number {
  if (v1.getDimension() !== v2.getDimension()) {
    throw new Error('Vectors must have the same dimension');
  }

  const values1 = v1.getValues();
  const values2 = v2.getValues();

  let sum = 0;
  for (let i = 0; i < values1.length; i++) {
    sum += Math.abs(values1[i] - values2[i]);
  }

  return sum;
}

/**
 * Cosine similarity (returns value between -1 and 1)
 */
export function cosineSimilarity(v1: Vector, v2: Vector): number {
  if (v1.getDimension() !== v2.getDimension()) {
    throw new Error('Vectors must have the same dimension');
  }

  const dotProduct = v1.dot(v2);
  const magnitude1 = v1.magnitude();
  const magnitude2 = v2.magnitude();

  if (magnitude1 === 0 || magnitude2 === 0) {
    return 0;
  }

  return dotProduct / (magnitude1 * magnitude2);
}

/**
 * Cosine distance (1 - cosine similarity)
 */
export function cosineDistance(v1: Vector, v2: Vector): number {
  return 1 - cosineSimilarity(v1, v2);
}

/**
 * Hamming distance (for binary vectors)
 */
export function hammingDistance(v1: Vector, v2: Vector): number {
  if (v1.getDimension() !== v2.getDimension()) {
    throw new Error('Vectors must have the same dimension');
  }

  const values1 = v1.getValues();
  const values2 = v2.getValues();

  let distance = 0;
  for (let i = 0; i < values1.length; i++) {
    if ((values1[i] > 0 ? 1 : 0) !== (values2[i] > 0 ? 1 : 0)) {
      distance++;
    }
  }

  return distance;
}

/**
 * Chebyshev distance (maximum absolute difference)
 */
export function chebyshevDistance(v1: Vector, v2: Vector): number {
  if (v1.getDimension() !== v2.getDimension()) {
    throw new Error('Vectors must have the same dimension');
  }

  const values1 = v1.getValues();
  const values2 = v2.getValues();

  let maxDiff = 0;
  for (let i = 0; i < values1.length; i++) {
    maxDiff = Math.max(maxDiff, Math.abs(values1[i] - values2[i]));
  }

  return maxDiff;
}

/**
 * Minkowski distance (generalized distance)
 */
export function minkowskiDistance(
  v1: Vector,
  v2: Vector,
  p: number = 2
): number {
  if (v1.getDimension() !== v2.getDimension()) {
    throw new Error('Vectors must have the same dimension');
  }

  if (p < 1) {
    throw new Error('Parameter p must be >= 1');
  }

  const values1 = v1.getValues();
  const values2 = v2.getValues();

  if (p === Infinity) {
    return chebyshevDistance(v1, v2);
  }

  let sum = 0;
  for (let i = 0; i < values1.length; i++) {
    sum += Math.pow(Math.abs(values1[i] - values2[i]), p);
  }

  return Math.pow(sum, 1 / p);
}

/**
 * Convert distance to similarity score (0-1)
 */
export function distanceToSimilarity(distance: number, maxDistance: number = 1): number {
  return Math.max(0, 1 - distance / maxDistance);
}

/**
 * Convert similarity to distance
 */
export function similarityToDistance(similarity: number): number {
  return 1 - similarity;
}

/**
 * Calculate similarity percentile
 */
export function similarityPercentile(
  similarity: number,
  minSimilarity: number = -1,
  maxSimilarity: number = 1
): number {
  return ((similarity - minSimilarity) / (maxSimilarity - minSimilarity)) * 100;
}
