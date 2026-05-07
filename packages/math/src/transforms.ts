/**
 * Vector transformation utilities for facial embeddings
 */

import { Vector } from './vectors';

/**
 * Apply PCA-like dimensionality reduction
 */
export function reduceDimension(
  vector: Vector,
  targetDimension: number
): Vector {
  const values = vector.getValues();

  if (targetDimension >= values.length) {
    return vector.clone();
  }

  // Simple truncation (in production, use proper PCA)
  return new Vector(values.slice(0, targetDimension));
}

/**
 * Apply min-max normalization
 */
export function minMaxNormalize(
  vector: Vector,
  min: number = 0,
  max: number = 1
): Vector {
  const values = vector.getValues();

  const currentMin = Math.min(...values);
  const currentMax = Math.max(...values);
  const range = currentMax - currentMin;

  if (range === 0) {
    return new Vector(values.map(() => (min + max) / 2));
  }

  return new Vector(
    values.map((v) => ((v - currentMin) / range) * (max - min) + min)
  );
}

/**
 * Apply z-score normalization (standardization)
 */
export function zScoreNormalize(vector: Vector): Vector {
  const values = vector.getValues();

  // Calculate mean
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;

  // Calculate standard deviation
  const variance =
    values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length;
  const stdDev = Math.sqrt(variance);

  if (stdDev === 0) {
    return new Vector(values.map(() => 0));
  }

  return new Vector(values.map((v) => (v - mean) / stdDev));
}

/**
 * Apply L2 normalization (unit vector)
 */
export function l2Normalize(vector: Vector): Vector {
  return vector.normalize();
}

/**
 * Apply quantization to reduce precision
 */
export function quantize(vector: Vector, levels: number = 256): Vector {
  const values = vector.getValues();
  const normalized = minMaxNormalize(vector, 0, 1);

  return new Vector(
    normalized.getValues().map((v) => Math.round(v * (levels - 1)) / (levels - 1))
  );
}

/**
 * Apply augmentation by adding noise
 */
export function augmentWithNoise(
  vector: Vector,
  noiseLevel: number = 0.01
): Vector {
  const values = vector.getValues();

  return new Vector(
    values.map((v) => v + (Math.random() - 0.5) * 2 * noiseLevel)
  );
}

/**
 * Interpolate between two vectors
 */
export function interpolate(
  v1: Vector,
  v2: Vector,
  t: number
): Vector {
  if (v1.getDimension() !== v2.getDimension()) {
    throw new Error('Vectors must have the same dimension');
  }

  if (t < 0 || t > 1) {
    throw new Error('Interpolation parameter t must be between 0 and 1');
  }

  const values1 = v1.getValues();
  const values2 = v2.getValues();

  return new Vector(
    values1.map((v, i) => v * (1 - t) + values2[i] * t)
  );
}

/**
 * Apply clipping to vector values
 */
export function clip(
  vector: Vector,
  min: number = -1,
  max: number = 1
): Vector {
  return new Vector(
    vector.getValues().map((v) => Math.max(min, Math.min(max, v)))
  );
}

/**
 * Apply exponential transformation
 */
export function exponentialTransform(vector: Vector): Vector {
  return new Vector(vector.getValues().map((v) => Math.exp(v)));
}

/**
 * Apply logarithmic transformation
 */
export function logarithmicTransform(vector: Vector): Vector {
  return new Vector(
    vector.getValues().map((v) => Math.log(Math.abs(v) + 1))
  );
}
