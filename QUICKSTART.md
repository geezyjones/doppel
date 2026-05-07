# Doppel Quick Start Guide

Get up and running with Doppel in 5 minutes!

## Prerequisites

- **Bun** >= 1.0.0 ([Install](https://bun.sh))
- **Node.js** >= 18 (optional, for compatibility)
- **Git**

## 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/yourusername/doppel.git
cd doppel

# Install dependencies with Bun
bun install
```

## 2. Configure Environment

Create `.env.local` files:

**apps/web/.env.local**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**apps/api/.env.local**
```env
PORT=3001
```

## 3. Start Development

```bash
# Start both frontend and API
bun run dev
```

This will start:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3001

## 4. Explore

### Frontend Pages

- **Home** (http://localhost:3000) - Overview and features
- **Scan** (http://localhost:3000/scan) - Upload photo placeholder
- **Matches** (http://localhost:3000/matches) - View matched users

### API Endpoints

```bash
# Check API health
curl http://localhost:3001/health

# List profiles
curl http://localhost:3001/api/profiles

# Search matches
curl -X POST http://localhost:3001/api/matches/search \
  -H "Content-Type: application/json" \
  -d '{"faceVector": [0.1, 0.2, ...], "limit": 10}'
```

## 5. Production Setup

### For Supabase & Pinecone Integration

Follow the [SETUP.md](./SETUP.md) guide for:
- Creating Supabase project
- Setting up Pinecone index
- Configuring environment variables

### For Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Vercel frontend deployment
- API deployment (Railway/Render/Fly.io)
- Database configuration

## Project Structure

```
doppel/
├── apps/web/           # Next.js frontend
├── apps/api/           # Hono API
├── packages/math/      # Vector math utilities
└── packages/shared/    # Shared types
```

## Common Commands

```bash
# Development
bun run dev              # Start all services
bun run --cwd apps/web dev    # Frontend only
bun run --cwd apps/api dev    # API only

# Building
bun run build            # Build all packages
bun run --cwd apps/web build  # Build frontend

# Code Quality
bun run lint             # Lint code
bun run format           # Format code
bun run test             # Run tests

# Package Management
bun install              # Install dependencies
bun update               # Update packages
```

## API Quick Reference

### Profiles

```bash
# Get all profiles
GET /api/profiles

# Get profile by ID
GET /api/profiles/:id

# Create profile
POST /api/profiles
Body: { "name": "John", "email": "john@example.com" }

# Update profile
PUT /api/profiles/:id
Body: { "name": "Jane" }

# Delete profile
DELETE /api/profiles/:id
```

### Matches

```bash
# Get matches for user
GET /api/matches/:userId

# Search with vector
POST /api/matches/search
Body: { "faceVector": [...], "limit": 10 }

# Get match details
GET /api/matches/detail/:matchId
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### Dependencies Not Installing

```bash
# Clear Bun cache
rm -rf ~/.bun
rm -rf node_modules

# Reinstall
bun install
```

### API Connection Error

- Ensure API is running: `bun run --cwd apps/api dev`
- Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`
- Verify port 3001 is not blocked

## Next Steps

1. **Read Documentation**
   - [README.md](./README.md) - Full project overview
   - [SETUP.md](./SETUP.md) - Detailed setup guide
   - [API.md](./apps/api/API.md) - API documentation

2. **Explore Code**
   - Frontend: `apps/web/src/`
   - API: `apps/api/src/`
   - Math: `packages/math/src/`

3. **Customize**
   - Update branding in `apps/web/src/app/globals.css`
   - Modify API routes in `apps/api/src/routes/`
   - Add math functions in `packages/math/src/`

4. **Deploy**
   - Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Set up Supabase and Pinecone
   - Configure environment variables

## Getting Help

- **Issues**: Check [GitHub Issues](https://github.com/yourusername/doppel/issues)
- **Discussions**: Start a [GitHub Discussion](https://github.com/yourusername/doppel/discussions)
- **Documentation**: See [README.md](./README.md)

## Key Technologies

- **Frontend**: Next.js 16, React 19, Tailwind CSS 4
- **Backend**: Hono 4, Bun runtime
- **Database**: Supabase (PostgreSQL)
- **Vector Search**: Pinecone
- **Language**: TypeScript

## Tips

✨ **Pro Tips**:
- Use `bun run dev` to start everything at once
- Check `apps/api/API.md` for detailed endpoint documentation
- Mock data is pre-populated for testing
- All pages are fully responsive

## Ready to Deploy?

Once you're comfortable with local development:

1. Push to GitHub
2. Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
3. Set up Vercel for frontend
4. Deploy API to Railway/Render/Fly.io
5. Configure Supabase and Pinecone

---

**Happy coding! 🚀**

For more details, see the full [README.md](./README.md)
