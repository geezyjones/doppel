# Doppel Project Summary

## Overview

**Doppel** is a modern full-stack monorepo for a facial-matching social application. It enables users to upload photos, find users with similar facial features, and connect with their digital twins.

## Project Statistics

- **Total Files**: 51+
- **Lines of Code**: 3,500+
- **Packages**: 4 (web, api, math, shared)
- **Languages**: TypeScript, JavaScript
- **Package Manager**: Bun workspaces

## Architecture

### Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | Next.js | 16 (App Router) |
| **UI Framework** | React | 19 |
| **Styling** | Tailwind CSS | 4 |
| **Backend** | Hono | 4 |
| **Runtime** | Bun | 1.0+ |
| **Database** | Supabase (PostgreSQL) | Latest |
| **Vector Search** | Pinecone | 2.0 |
| **Language** | TypeScript | 5.3 |

### Monorepo Structure

```
doppel/
├── apps/
│   ├── web/                    # Next.js 16 Frontend
│   │   ├── src/
│   │   │   ├── app/           # App Router pages
│   │   │   ├── components/    # React components
│   │   │   ├── hooks/         # Custom React hooks
│   │   │   └── lib/           # Utilities and API client
│   │   ├── public/            # Static assets
│   │   ├── next.config.js
│   │   └── tailwind.config.js
│   │
│   └── api/                    # Hono API Server
│       ├── src/
│       │   ├── routes/        # API endpoints
│       │   ├── lib/           # Database and service clients
│       │   └── middleware/    # Request handlers
│       ├── API.md             # API documentation
│       └── tsconfig.json
│
├── packages/
│   ├── math/                   # Vector Math Library
│   │   ├── src/
│   │   │   ├── vectors.ts     # Vector operations
│   │   │   ├── transforms.ts  # Embedding transformations
│   │   │   └── metrics.ts     # Distance/similarity metrics
│   │   └── tsconfig.json
│   │
│   └── shared/                 # Shared Types & Utils
│       ├── src/
│       │   ├── types.ts       # TypeScript interfaces
│       │   └── utils.ts       # Common utilities
│       └── tsconfig.json
│
├── .github/
│   └── workflows/
│       └── ci.yml             # GitHub Actions CI/CD
│
├── README.md                   # Project documentation
├── SETUP.md                    # Setup instructions
├── DEPLOYMENT.md               # Deployment guide
├── CONTRIBUTING.md             # Contribution guidelines
├── LICENSE                     # MIT License
├── vercel.json                 # Vercel configuration
└── tsconfig.json              # Root TypeScript config
```

## Key Features

### Frontend (Next.js)

✅ **Home Page** - Feature overview and navigation
✅ **Scan Page** - Camera placeholder for facial capture
✅ **Matches Dashboard** - Display matched users with similarity scores
✅ **Navigation Component** - Global navigation bar
✅ **Responsive Design** - Tailwind CSS styling
✅ **API Integration** - Axios client for backend communication
✅ **Custom Hooks** - useMatches, useProfiles for data fetching
✅ **Loading States** - Loading spinners and error handling
✅ **Mock UI Components** - Camera placeholder, match cards

### Backend (Hono API)

✅ **Health Check Endpoints** - Server status and readiness
✅ **Profile Management** - CRUD operations for user profiles
✅ **Vector Search** - Similarity search with face embeddings
✅ **Batch Operations** - Bulk search for multiple users
✅ **Error Handling** - Comprehensive error middleware
✅ **CORS Support** - Cross-origin request handling
✅ **Mock Data** - Pre-populated profiles for testing
✅ **Embedding Support** - Face vector generation and normalization

### Math Package

✅ **Vector Class** - Object-oriented vector operations
✅ **Distance Metrics** - Euclidean, Manhattan, Cosine, Hamming, Chebyshev
✅ **Similarity Metrics** - Cosine similarity, distance-to-similarity conversion
✅ **Transformations** - Normalization, quantization, interpolation
✅ **Augmentation** - Noise addition, dimensionality reduction
✅ **Validation** - Vector format and dimension checking

### Shared Package

✅ **TypeScript Interfaces** - Profile, Match, FaceVector types
✅ **Utility Functions** - Vector math, validation helpers
✅ **API Response Types** - Standardized response formats

## Database Schema

### Tables

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| **profiles** | User profiles | id, user_id, name, email, face_vector |
| **matches** | Facial matches | id, user_id_1, user_id_2, similarity_score |
| **connections** | User connections | id, user_id_1, user_id_2, status |
| **audit_logs** | Activity logs | id, user_id, action, resource_type |

### Indexes

- Vector similarity index on `face_vector` (IVFFlat)
- B-tree indexes on user IDs and emails
- Composite indexes on frequently queried columns

## API Endpoints

### Health
- `GET /health` - Server status
- `GET /health/ready` - Readiness check

### Profiles
- `GET /api/profiles` - List all profiles
- `GET /api/profiles/:id` - Get profile by ID
- `POST /api/profiles` - Create profile
- `PUT /api/profiles/:id` - Update profile
- `DELETE /api/profiles/:id` - Delete profile
- `GET /api/profiles/:id/similarity/:otherId` - Get similarity between two profiles

### Matches
- `GET /api/matches/:userId` - Get matches for user
- `POST /api/matches/search` - Vector similarity search
- `GET /api/matches/detail/:matchId` - Get match details
- `POST /api/matches/batch-search` - Batch search for multiple users

## Development Workflow

### Installation

```bash
cd doppel
bun install
```

### Development

```bash
# Start both frontend and API
bun run dev

# Or separately:
bun run --cwd apps/web dev      # Frontend on :3000
bun run --cwd apps/api dev      # API on :3001
```

### Building

```bash
bun run build
```

### Testing

```bash
bun run test
```

### Linting

```bash
bun run lint
```

## Deployment

### Frontend (Vercel)

1. Connect GitHub repository to Vercel
2. Set environment variables
3. Deploy automatically on push to main

**Environment Variables:**
```
NEXT_PUBLIC_API_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

### API (Railway/Render/Fly.io)

1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically

**Environment Variables:**
```
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
PINECONE_API_KEY
PINECONE_ENVIRONMENT
PINECONE_INDEX_NAME
```

## Performance Optimizations

### Frontend
- Next.js automatic code splitting
- Image optimization with next/image
- CSS-in-JS with Tailwind
- Lazy loading components

### Backend
- Connection pooling with Supabase
- Vector indexing with Pinecone
- Request caching
- Gzip compression

### Database
- Vector similarity indexes
- Query optimization
- Connection pooling
- Automated backups

## Security Features

✅ **Type Safety** - Full TypeScript coverage
✅ **CORS Protection** - Configurable origin whitelist
✅ **Environment Variables** - Sensitive data in .env
✅ **Row-Level Security** - Supabase RLS policies
✅ **Input Validation** - Request body validation
✅ **Error Handling** - Secure error messages

## Testing Strategy

### Unit Tests
- Math package functions
- Utility functions
- Vector operations

### Integration Tests
- API endpoints
- Database operations
- Vector search

### E2E Tests
- User flows
- Profile creation
- Match searching

## Future Enhancements

### Short Term
- [ ] Real face embedding model (TensorFlow.js or OpenAI Vision)
- [ ] User authentication with Supabase Auth
- [ ] Real-time notifications with Supabase Realtime
- [ ] User messaging system

### Medium Term
- [ ] Advanced search filters
- [ ] User profiles customization
- [ ] Social features (follow, like, comment)
- [ ] Analytics dashboard

### Long Term
- [ ] Mobile app (React Native/Expo)
- [ ] Desktop app (Electron)
- [ ] AI-powered recommendations
- [ ] Video call integration

## Documentation

| Document | Purpose |
|----------|---------|
| **README.md** | Project overview and quick start |
| **SETUP.md** | Detailed setup instructions |
| **DEPLOYMENT.md** | Production deployment guide |
| **CONTRIBUTING.md** | Contribution guidelines |
| **API.md** | API endpoint documentation |
| **PROJECT_SUMMARY.md** | This document |

## File Statistics

### Frontend (apps/web)
- Components: 5
- Hooks: 2
- Pages: 3
- Utilities: 1
- Config files: 4

### Backend (apps/api)
- Routes: 3
- Middleware: 2
- Libraries: 3
- Config files: 2

### Packages
- Math functions: 30+
- Shared types: 6
- Shared utilities: 6

## Dependencies

### Frontend
- next@16
- react@19
- tailwindcss@4
- axios@1.6

### Backend
- hono@4
- @hono/node-server@1
- @supabase/supabase-js@2.38
- @pinecone-database/pinecone@2

### Development
- typescript@5.3
- eslint@8
- prettier@3

## Git History

```
Initial commit: Doppel monorepo setup
docs: Add deployment guide, contributing guidelines, and CI/CD workflow
```

## Contact & Support

- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Email**: support@doppel.app (when available)

## License

MIT License - See LICENSE file for details

## Contributors

- Initial development team

## Acknowledgments

- Next.js team for excellent framework
- Hono for lightweight API framework
- Supabase for database and auth
- Pinecone for vector search
- Bun for fast package manager and runtime

---

**Project Status**: ✅ Initial Release Ready
**Last Updated**: 2024
**Version**: 0.1.0
