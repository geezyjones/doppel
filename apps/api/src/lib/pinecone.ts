import { Pinecone } from '@pinecone-database/pinecone';

const apiKey = process.env.PINECONE_API_KEY || '';
const environment = process.env.PINECONE_ENVIRONMENT || 'us-east-1-aws';
const indexName = process.env.PINECONE_INDEX_NAME || 'doppel-faces';

if (!apiKey) {
  console.warn('Pinecone API key not configured');
}

let pinecone: Pinecone | null = null;

/**
 * Initialize Pinecone client
 */
export function getPineconeClient(): Pinecone {
  if (!pinecone) {
    pinecone = new Pinecone({
      apiKey,
    });
  }
  return pinecone;
}

/**
 * Get index
 */
export async function getIndex() {
  const client = getPineconeClient();
  return client.Index(indexName);
}

/**
 * Upsert face vector to Pinecone
 */
export async function upsertFaceVector(
  userId: string,
  vector: number[],
  metadata?: Record<string, any>
) {
  try {
    const index = await getIndex();

    await index.upsert([
      {
        id: userId,
        values: vector,
        metadata: {
          userId,
          ...metadata,
          timestamp: new Date().toISOString(),
        },
      },
    ]);

    console.log(`Upserted vector for user ${userId}`);
  } catch (error) {
    console.error('Error upserting vector to Pinecone:', error);
    throw error;
  }
}

/**
 * Query similar vectors
 */
export async function querySimilarVectors(
  vector: number[],
  topK: number = 10,
  filter?: Record<string, any>
) {
  try {
    const index = await getIndex();

    const results = await index.query({
      vector,
      topK,
      includeMetadata: true,
      filter,
    });

    return results.matches || [];
  } catch (error) {
    console.error('Error querying Pinecone:', error);
    throw error;
  }
}

/**
 * Delete vector from Pinecone
 */
export async function deleteVector(userId: string) {
  try {
    const index = await getIndex();
    await index.deleteOne(userId);
    console.log(`Deleted vector for user ${userId}`);
  } catch (error) {
    console.error('Error deleting vector from Pinecone:', error);
    throw error;
  }
}

/**
 * Get vector statistics
 */
export async function getVectorStats() {
  try {
    const index = await getIndex();
    const stats = await index.describeIndexStats();
    return stats;
  } catch (error) {
    console.error('Error getting Pinecone stats:', error);
    throw error;
  }
}

/**
 * Batch upsert vectors
 */
export async function batchUpsertVectors(
  vectors: Array<{
    id: string;
    values: number[];
    metadata?: Record<string, any>;
  }>
) {
  try {
    const index = await getIndex();

    const records = vectors.map((v) => ({
      id: v.id,
      values: v.values,
      metadata: {
        ...v.metadata,
        timestamp: new Date().toISOString(),
      },
    }));

    await index.upsert(records);
    console.log(`Upserted ${records.length} vectors to Pinecone`);
  } catch (error) {
    console.error('Error batch upserting vectors:', error);
    throw error;
  }
}
