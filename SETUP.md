# Doppel Setup Guide

This guide walks you through setting up Doppel with Supabase and Pinecone.

## Prerequisites

- Bun >= 1.0.0
- A Supabase account (https://supabase.com)
- A Pinecone account (https://www.pinecone.io)
- GitHub account for repository

## Step 1: Supabase Setup

### 1.1 Create a Supabase Project

1. Go to https://app.supabase.com
2. Click "New Project"
3. Enter project name: `doppel`
4. Set a strong password
5. Select your region
6. Click "Create new project"

### 1.2 Get Your Credentials

1. Go to Project Settings → API
2. Copy:
   - `Project URL` → `SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### 1.3 Initialize Database Schema

1. Go to SQL Editor in Supabase
2. Create a new query
3. Copy the contents of `apps/api/src/lib/schema.sql`
4. Paste into the SQL editor
5. Click "Run"

This will create:
- `profiles` table with vector column
- `matches` table
- `connections` table
- `audit_logs` table
- Indexes and RLS policies

## Step 2: Pinecone Setup

### 2.1 Create a Pinecone Index

1. Go to https://app.pinecone.io
2. Click "Create Index"
3. Configure:
   - **Name**: `doppel-faces`
   - **Dimension**: `128` (for face embeddings)
   - **Metric**: `cosine` (for similarity search)
   - **Pod Type**: `starter` (for development)
4. Click "Create Index"

### 2.2 Get Your API Key

1. Go to API Keys
2. Copy your API key
3. Note your environment (e.g., `us-east-1-aws`)

## Step 3: Environment Configuration

### 3.1 Frontend Configuration

Create `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3.2 API Configuration

Create `apps/api/.env.local`:

```env
PORT=3001

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Pinecone
PINECONE_API_KEY=your-api-key
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX_NAME=doppel-faces

# CORS
CORS_ORIGIN=http://localhost:3000
```

## Step 4: Install Dependencies

```bash
cd /path/to/doppel
bun install
```

## Step 5: Run Development Server

```bash
# Start both frontend and API
bun run dev

# Or start separately:
bun run --cwd apps/web dev      # Frontend on :3000
bun run --cwd apps/api dev      # API on :3001
```

## Step 6: Test the Setup

### 6.1 Frontend

1. Open http://localhost:3000
2. Navigate to `/scan` page
3. Try uploading a photo
4. Navigate to `/matches` page

### 6.2 API

1. Test health check: `curl http://localhost:3001/health`
2. List profiles: `curl http://localhost:3001/api/profiles`

## Step 7: Deployment

### Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel deploy

# Set environment variables in Vercel dashboard
```

### Deploy API

Options:
- **Bun Deploy**: https://bun.sh/deploy
- **Railway**: https://railway.app
- **Render**: https://render.com
- **Fly.io**: https://fly.io

## Troubleshooting

### Supabase Connection Issues

- Verify `SUPABASE_URL` and keys are correct
- Check Supabase project is active
- Ensure database is initialized with schema

### Pinecone Connection Issues

- Verify `PINECONE_API_KEY` is correct
- Check index name matches `PINECONE_INDEX_NAME`
- Ensure environment is correct (e.g., `us-east-1-aws`)

### CORS Issues

- Update `CORS_ORIGIN` in API `.env.local`
- Ensure frontend URL matches CORS configuration

## Next Steps

1. Implement real face embedding model (e.g., using TensorFlow.js or OpenAI Vision)
2. Add user authentication with Supabase Auth
3. Implement real-time notifications with Supabase Realtime
4. Add messaging between matched users
5. Deploy to production

## Documentation

- [Supabase Docs](https://supabase.com/docs)
- [Pinecone Docs](https://docs.pinecone.io)
- [Next.js Docs](https://nextjs.org/docs)
- [Hono Docs](https://hono.dev)
