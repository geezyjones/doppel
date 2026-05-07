/**
 * Vector operations for facial embeddings
 */

export class Vector {
  private values: number[];
  private dimension: number;

  constructor(values: number[]) {
    if (!Array.isArray(values) || values.length === 0) {
      throw new Error('Vector must be a non-empty array');
    }

    if (!values.every((v) => typeof v === 'number' && isFinite(v))) {
      throw new Error('Vector must contain only finite numbers');
    }

    this.values = values;
    this.dimension = values.length;
  }

  /**
   * Get vector values
   */
  getValues(): number[] {
    return [...this.values];
  }

  /**
   * Get vector dimension
   */
  getDimension(): number {
    return this.dimension;
  }

  /**
   * Get magnitude (L2 norm)
   */
  magnitude(): number {
    return Math.sqrt(this.values.reduce((sum, v) => sum + v * v, 0));
  }

  /**
   * Normalize vector to unit length
   */
  normalize(): Vector {
    const mag = this.magnitude();
    if (mag === 0) {
      return new Vector(this.values);
    }
    return new Vector(this.values.map((v) => v / mag));
  }

  /**
   * Dot product with another vector
   */
  dot(other: Vector): number {
    if (this.dimension !== other.dimension) {
      throw new Error('Vectors must have the same dimension');
    }

    return this.values.reduce((sum, v, i) => sum + v * other.values[i], 0);
  }

  /**
   * Add another vector
   */
  add(other: Vector): Vector {
    if (this.dimension !== other.dimension) {
      throw new Error('Vectors must have the same dimension');
    }

    return new Vector(this.values.map((v, i) => v + other.values[i]));
  }

  /**
   * Subtract another vector
   */
  subtract(other: Vector): Vector {
    if (this.dimension !== other.dimension) {
      throw new Error('Vectors must have the same dimension');
    }

    return new Vector(this.values.map((v, i) => v - other.values[i]));
  }

  /**
   * Scalar multiplication
   */
  scale(scalar: number): Vector {
    return new Vector(this.values.map((v) => v * scalar));
  }

  /**
   * Clone vector
   */
  clone(): Vector {
    return new Vector([...this.values]);
  }

  /**
   * Convert to JSON
   */
  toJSON(): number[] {
    return this.getValues();
  }
}

/**
 * Create vector from array
 */
export function createVector(values: number[]): Vector {
  return new Vector(values);
}

/**
 * Create zero vector
 */
export function zeroVector(dimension: number): Vector {
  return new Vector(Array(dimension).fill(0));
}

/**
 * Create random vector
 */
export function randomVector(dimension: number): Vector {
  return new Vector(Array(dimension).fill(0).map(() => Math.random()));
}

/**
 * Create unit vector
 */
export function unitVector(dimension: number, index: number): Vector {
  const values = Array(dimension).fill(0);
  values[index] = 1;
  return new Vector(values);
}
