'use client';

import { useState, useEffect } from 'react';
import { getMatches, searchMatches } from '@/lib/api';

interface Match {
  id: string;
  userId: string;
  matchedUserId: string;
  similarity: number;
  vectorDistance: number;
  createdAt: string;
}

export function useMatches(userId: string, limit: number = 10) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const data = await getMatches(userId, limit);
        setMatches(data.matches || []);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchMatches();
    }
  }, [userId, limit]);

  return { matches, loading, error };
}

export function useSearchMatches() {
  const [results, setResults] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async (
    faceVector: number[],
    limit: number = 10,
    threshold: number = 0.5
  ) => {
    try {
      setLoading(true);
      const data = await searchMatches(faceVector, limit, threshold);
      setResults(data.results || []);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, search };
}
