import {
  Vector,
  l2Normalize,
  cosineSimilarity,
  euclideanDistance,
} from '@doppel/math';

/**
 * Generate mock face embedding (in production, use actual ML model)
 */
export function generateMockEmbedding(dimension: number = 128): number[] {
  return Array.from({ length: dimension }, () => Math.random() - 0.5);
}

/**
 * Normalize embedding for storage
 */
export function normalizeEmbedding(embedding: number[]): number[] {
  const vector = new Vector(embedding);
  const normalized = l2Normalize(vector);
  return normalized.getValues();
}

/**
 * Calculate similarity between two embeddings
 */
export function calculateSimilarity(
  embedding1: number[],
  embedding2: number[]
): number {
  const v1 = new Vector(embedding1);
  const v2 = new Vector(embedding2);
  return cosineSimilarity(v1, v2);
}

/**
 * Calculate distance between two embeddings
 */
export function calculateDistance(
  embedding1: number[],
  embedding2: number[]
): number {
  const v1 = new Vector(embedding1);
  const v2 = new Vector(embedding2);
  return euclideanDistance(v1, v2);
}

/**
 * Convert similarity score to percentage
 */
export function similarityToPercentage(similarity: number): number {
  // Cosine similarity ranges from -1 to 1, convert to 0-100
  return Math.round(((similarity + 1) / 2) * 100);
}

/**
 * Batch normalize embeddings
 */
export function batchNormalizeEmbeddings(
  embeddings: number[][]
): number[][] {
  return embeddings.map((embedding) => normalizeEmbedding(embedding));
}

/**
 * Calculate similarity matrix for multiple embeddings
 */
export function calculateSimilarityMatrix(embeddings: number[][]): number[][] {
  const n = embeddings.length;
  const matrix: number[][] = Array(n)
    .fill(null)
    .map(() => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      const similarity = calculateSimilarity(embeddings[i], embeddings[j]);
      matrix[i][j] = similarity;
      matrix[j][i] = similarity;
    }
  }

  return matrix;
}

/**
 * Find top K similar embeddings
 */
export function findTopKSimilar(
  queryEmbedding: number[],
  embeddings: Array<{ id: string; embedding: number[] }>,
  k: number = 10,
  threshold: number = 0.5
): Array<{ id: string; similarity: number }> {
  const results = embeddings
    .map((item) => ({
      id: item.id,
      similarity: calculateSimilarity(queryEmbedding, item.embedding),
    }))
    .filter((result) => result.similarity >= threshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, k);

  return results;
}

/**
 * Validate embedding dimensions
 */
export function validateEmbedding(
  embedding: unknown,
  expectedDimension: number = 128
): embedding is number[] {
  if (!Array.isArray(embedding)) {
    return false;
  }

  if (embedding.length !== expectedDimension) {
    return false;
  }

  return embedding.every((val) => typeof val === 'number' && isFinite(val));
}

/**
 * Augment embedding with noise for testing
 */
export function augmentEmbeddingWithNoise(
  embedding: number[],
  noiseLevel: number = 0.01
): number[] {
  return embedding.map(
    (val) => val + (Math.random() - 0.5) * 2 * noiseLevel
  );
}

/**
 * Interpolate between two embeddings
 */
export function interpolateEmbeddings(
  embedding1: number[],
  embedding2: number[],
  t: number
): number[] {
  if (embedding1.length !== embedding2.length) {
    throw new Error('Embeddings must have the same dimension');
  }

  if (t < 0 || t > 1) {
    throw new Error('Interpolation parameter t must be between 0 and 1');
  }

  return embedding1.map(
    (val, i) => val * (1 - t) + embedding2[i] * t
  );
}
