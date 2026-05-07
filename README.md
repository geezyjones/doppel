# Doppel - Facial Matching Social App

A modern full-stack monorepo for a facial-matching social application built with Next.js, Hono, Bun, Supabase, and Pinecone.

## 📋 Project Structure

```
doppel/
├── apps/
│   ├── web/                 # Next.js 16 frontend (App Router)
│   └── api/                 # Hono API server
├── packages/
│   ├── math/                # Custom vector math & transformations
│   └── shared/              # Shared types and utilities
└── package.json             # Root workspace config
```

## 🚀 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Backend**: Hono 4, Bun runtime
- **Database**: Supabase (PostgreSQL)
- **Vector Search**: Pinecone
- **Package Manager**: Bun workspaces
- **Language**: TypeScript

## 📦 Packages

### `apps/web`
Next.js frontend application with:
- `/` - Home page with feature overview
- `/scan` - Camera placeholder for facial capture
- `/matches` - Dashboard showing matched users
- Mock UI components and styling

### `apps/api`
Hono API server with:
- `/health` - Health check endpoints
- `/api/profiles` - User profile management
- `/api/matches` - Facial matching search
- CORS middleware for frontend integration

### `packages/math`
Custom vector mathematics library:
- **vectors.ts** - Vector class and operations
- **transforms.ts** - Embedding transformations (normalization, quantization, etc.)
- **metrics.ts** - Distance and similarity metrics

### `packages/shared`
Shared types and utilities:
- **types.ts** - TypeScript interfaces for Profile, Match, etc.
- **utils.ts** - Common utility functions

## 🛠️ Getting Started

### Prerequisites
- Bun >= 1.0.0
- Node.js >= 18 (for compatibility)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/doppel.git
cd doppel

# Install dependencies
bun install
```

### Environment Setup

Create `.env.local` files in each app:

**apps/web/.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

**apps/api/.env.local**
```
PORT=3001
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PINECONE_API_KEY=your-api-key
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX_NAME=doppel-faces
```

### Development

```bash
# Start both frontend and API in development mode
bun run dev

# Or start them separately:
bun run --cwd apps/web dev
bun run --cwd apps/api dev
```

Frontend: http://localhost:3000
API: http://localhost:3001

### Building

```bash
# Build all packages
bun run build

# Or build specific packages:
bun run --cwd apps/web build
bun run --cwd apps/api build
```

## 📚 API Endpoints

### Health Check
- `GET /health` - Server status
- `GET /health/ready` - Readiness check

### Profiles
- `GET /api/profiles` - List all profiles
- `GET /api/profiles/:id` - Get profile by ID
- `POST /api/profiles` - Create new profile
- `PUT /api/profiles/:id` - Update profile
- `DELETE /api/profiles/:id` - Delete profile

### Matches
- `GET /api/matches/:userId` - Get matches for user
- `POST /api/matches/search` - Vector similarity search
- `GET /api/matches/detail/:matchId` - Get match details

## 🔧 Vector Math Features

The `@doppel/math` package provides:

- **Vector Operations**: Addition, subtraction, dot product, magnitude
- **Transformations**: Normalization, quantization, dimensionality reduction
- **Distance Metrics**: Euclidean, Manhattan, Cosine, Hamming, Chebyshev
- **Similarity Scoring**: Convert distances to similarity percentages

Example usage:
```typescript
import { Vector, cosineSimilarity, l2Normalize } from '@doppel/math';

const v1 = new Vector([0.1, 0.2, 0.3]);
const v2 = new Vector([0.15, 0.25, 0.35]);

const normalized = l2Normalize(v1);
const similarity = cosineSimilarity(normalized, v2);
```

## 🌐 Deployment

### Frontend (Vercel)

```bash
# Deploy to Vercel
vercel deploy
```

### API (Optional - Bun Deploy, Railway, etc.)

```bash
# Build for production
bun run build

# Deploy dist folder to your hosting
```

## 📝 Development Notes

- All packages use TypeScript with strict mode enabled
- Shared types ensure consistency across frontend and API
- Math package is framework-agnostic and can be used independently
- Mock data is used for development; replace with real API calls in production

## 🔐 Security

- Environment variables for sensitive data
- CORS configured for frontend origin
- API validation for incoming requests
- Type-safe operations across the stack

## 📄 License

MIT

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## 📞 Support

For issues and questions, please open a GitHub issue.
