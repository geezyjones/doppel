import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase credentials not configured');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Initialize Supabase tables
 * Run this once to set up the database schema
 */
export async function initializeDatabase() {
  try {
    // Create profiles table
    const { error: profilesError } = await supabase.rpc('create_profiles_table', {});

    if (profilesError && !profilesError.message.includes('already exists')) {
      console.error('Error creating profiles table:', profilesError);
    }

    // Create matches table
    const { error: matchesError } = await supabase.rpc('create_matches_table', {});

    if (matchesError && !matchesError.message.includes('already exists')) {
      console.error('Error creating matches table:', matchesError);
    }

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
}

/**
 * Get or create a profile
 */
export async function getOrCreateProfile(userId: string, data: any) {
  const { data: existing, error: fetchError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (existing) {
    return existing;
  }

  if (fetchError && fetchError.code !== 'PGRST116') {
    throw fetchError;
  }

  const { data: newProfile, error: createError } = await supabase
    .from('profiles')
    .insert([{ id: userId, ...data }])
    .select()
    .single();

  if (createError) {
    throw createError;
  }

  return newProfile;
}

/**
 * Store face vector for a profile
 */
export async function storeFaceVector(
  userId: string,
  vector: number[],
  metadata?: Record<string, any>
) {
  const { error } = await supabase
    .from('profiles')
    .update({
      face_vector: vector,
      face_vector_metadata: metadata,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);

  if (error) {
    throw error;
  }
}

/**
 * Get profile with face vector
 */
export async function getProfileWithVector(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, name, email, face_vector, face_vector_metadata')
    .eq('id', userId)
    .single();

  if (error) {
    throw error;
  }

  return data;
}

/**
 * List all profiles with vectors
 */
export async function listProfilesWithVectors() {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, name, email, face_vector')
    .not('face_vector', 'is', null);

  if (error) {
    throw error;
  }

  return data;
}
