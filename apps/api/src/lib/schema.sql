-- Doppel Database Schema for Supabase

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  avatar TEXT,
  bio TEXT,
  face_vector VECTOR(128),
  face_vector_metadata JSONB,
  profile_image_url TEXT,
  is_public BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

-- Create vector index for similarity search
CREATE INDEX IF NOT EXISTS idx_profiles_face_vector ON profiles USING ivfflat (face_vector vector_cosine_ops) WITH (lists = 100);

-- Matches table
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id_1 TEXT NOT NULL,
  user_id_2 TEXT NOT NULL,
  similarity_score FLOAT NOT NULL,
  vector_distance FLOAT NOT NULL,
  is_mutual BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_user_1 FOREIGN KEY (user_id_1) REFERENCES profiles(user_id),
  CONSTRAINT fk_user_2 FOREIGN KEY (user_id_2) REFERENCES profiles(user_id),
  CONSTRAINT check_different_users CHECK (user_id_1 != user_id_2)
);

-- Create indexes on matches table
CREATE INDEX IF NOT EXISTS idx_matches_user_1 ON matches(user_id_1);
CREATE INDEX IF NOT EXISTS idx_matches_user_2 ON matches(user_id_2);
CREATE INDEX IF NOT EXISTS idx_matches_similarity ON matches(similarity_score DESC);

-- Connections table (for mutual matches/follows)
CREATE TABLE IF NOT EXISTS connections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id_1 TEXT NOT NULL,
  user_id_2 TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, connected, blocked
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_conn_user_1 FOREIGN KEY (user_id_1) REFERENCES profiles(user_id),
  CONSTRAINT fk_conn_user_2 FOREIGN KEY (user_id_2) REFERENCES profiles(user_id),
  CONSTRAINT check_conn_different_users CHECK (user_id_1 != user_id_2)
);

-- Create indexes on connections table
CREATE INDEX IF NOT EXISTS idx_connections_user_1 ON connections(user_id_1);
CREATE INDEX IF NOT EXISTS idx_connections_user_2 ON connections(user_id_2);
CREATE INDEX IF NOT EXISTS idx_connections_status ON connections(status);

-- Audit logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT,
  action TEXT NOT NULL,
  resource_type TEXT,
  resource_id TEXT,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on audit logs
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE connections ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Profiles are viewable by everyone" ON profiles
  FOR SELECT USING (is_public = true);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid()::text = user_id);

-- RLS Policies for matches
CREATE POLICY "Matches are viewable by involved users" ON matches
  FOR SELECT USING (
    auth.uid()::text = user_id_1 OR auth.uid()::text = user_id_2
  );

-- RLS Policies for connections
CREATE POLICY "Connections are viewable by involved users" ON connections
  FOR SELECT USING (
    auth.uid()::text = user_id_1 OR auth.uid()::text = user_id_2
  );

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_matches_updated_at BEFORE UPDATE ON matches
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_connections_updated_at BEFORE UPDATE ON connections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
