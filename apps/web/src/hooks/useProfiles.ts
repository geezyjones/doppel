'use client';

import { useState, useEffect } from 'react';
import { getProfiles, getProfile, createProfile } from '@/lib/api';

interface Profile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  faceVector: number[];
  createdAt: string;
}

export function useProfiles() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        setLoading(true);
        const data = await getProfiles();
        setProfiles(data.data || []);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
        setProfiles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, []);

  return { profiles, loading, error };
}

export function useProfile(id: string) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await getProfile(id);
        setProfile(data);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProfile();
    }
  }, [id]);

  return { profile, loading, error };
}

export function useCreateProfile() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (data: {
    name: string;
    email: string;
    avatar?: string;
  }) => {
    try {
      setLoading(true);
      const newProfile = await createProfile(data);
      setError(null);
      return newProfile;
    } catch (err) {
      setError((err as Error).message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error };
}
