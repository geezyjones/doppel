# Doppel Deployment Guide

This guide covers deploying Doppel to production environments.

## Prerequisites

- GitHub repository (public or private)
- Vercel account (for frontend)
- Supabase project (production)
- Pinecone account (production)
- Domain name (optional)

## Frontend Deployment (Vercel)

### Step 1: Connect Repository to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Select `apps/web` as root directory
5. Click "Deploy"

### Step 2: Set Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables:

```
NEXT_PUBLIC_API_URL=https://your-api-domain.com
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Step 3: Configure Custom Domain

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed by Vercel

### Step 4: Enable Auto-Deployment

- Automatic deployments on push to main branch
- Preview deployments for pull requests

## API Deployment Options

### Option 1: Railway

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Choose your repository
5. Set root directory to `apps/api`
6. Add environment variables
7. Deploy

**Environment Variables:**
```
PORT=3001
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PINECONE_API_KEY=your-api-key
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX_NAME=doppel-faces
CORS_ORIGIN=https://your-domain.com
```

### Option 2: Render

1. Go to https://render.com
2. Click "New +"
3. Select "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: doppel-api
   - **Root Directory**: apps/api
   - **Build Command**: `bun install && bun run build`
   - **Start Command**: `bun dist/index.js`
   - **Environment**: Node
6. Add environment variables
7. Deploy

### Option 3: Fly.io

1. Install Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. Authenticate: `flyctl auth login`
3. Create app: `flyctl launch --name doppel-api`
4. Configure `fly.toml`:

```toml
app = "doppel-api"
primary_region = "iad"

[build]
builder = "paketobuildpacks"

[env]
PORT = "3001"
```

5. Set secrets:
```bash
flyctl secrets set SUPABASE_URL=...
flyctl secrets set SUPABASE_SERVICE_ROLE_KEY=...
flyctl secrets set PINECONE_API_KEY=...
```

6. Deploy: `flyctl deploy`

## Database Setup (Supabase Production)

### Step 1: Create Production Project

1. Go to https://app.supabase.com
2. Create new project
3. Set strong password
4. Select production region

### Step 2: Initialize Schema

1. Go to SQL Editor
2. Run the schema from `apps/api/src/lib/schema.sql`
3. Verify tables are created

### Step 3: Enable RLS

All tables have RLS policies configured in the schema.

### Step 4: Backup Configuration

1. Go to Project Settings → Backups
2. Enable automated backups
3. Set backup frequency

## Vector Search Setup (Pinecone Production)

### Step 1: Create Production Index

1. Go to https://app.pinecone.io
2. Create index:
   - **Name**: doppel-faces-prod
   - **Dimension**: 128
   - **Metric**: cosine
   - **Pod Type**: p1 (production)

### Step 2: Get Credentials

1. Copy API Key
2. Note environment
3. Update API configuration

## Monitoring & Logging

### Vercel

- Built-in analytics
- Error tracking
- Performance monitoring

### API Logs

**Railway**: Dashboard → Logs tab
**Render**: Services → Logs
**Fly.io**: `flyctl logs`

### Database Monitoring

**Supabase**: Project Settings → Database → Monitoring

## Security Checklist

- [ ] All environment variables set
- [ ] CORS configured correctly
- [ ] SSL/TLS enabled
- [ ] Database backups enabled
- [ ] RLS policies active
- [ ] API rate limiting configured
- [ ] Error logging enabled
- [ ] Monitoring alerts set up

## Performance Optimization

### Frontend

- Enable Vercel Analytics
- Optimize images
- Enable caching headers
- Minify CSS/JS

### API

- Enable gzip compression
- Set up caching
- Use connection pooling
- Monitor response times

### Database

- Create indexes on frequently queried columns
- Optimize vector search queries
- Monitor query performance

## Scaling

### Horizontal Scaling

- Vercel: Automatic
- Railway/Render: Increase instance size
- Fly.io: Add regions

### Database Scaling

- Supabase: Upgrade plan
- Pinecone: Upgrade pod type

## Disaster Recovery

### Backup Strategy

1. **Database**: Automated daily backups
2. **Code**: Git repository
3. **Secrets**: Stored in environment variables

### Recovery Procedures

1. Database restore from backup
2. Redeploy from git
3. Restore environment variables

## Monitoring & Alerts

### Set Up Alerts For

- API response time > 1s
- Error rate > 1%
- Database connection issues
- Vector search failures

## Troubleshooting

### Common Issues

**CORS Errors**
- Check `CORS_ORIGIN` environment variable
- Ensure frontend domain is whitelisted

**Database Connection Errors**
- Verify connection string
- Check IP whitelist
- Verify credentials

**Vector Search Failures**
- Check Pinecone API key
- Verify index exists
- Check vector dimensions

**Performance Issues**
- Check database query performance
- Monitor API response times
- Review resource usage

## Rollback Procedures

### Frontend

1. Vercel Dashboard → Deployments
2. Select previous deployment
3. Click "Redeploy"

### API

- Railway/Render: Select previous deployment
- Fly.io: `flyctl releases` and `flyctl releases rollback`

## Post-Deployment

1. Run smoke tests
2. Monitor error rates
3. Check performance metrics
4. Verify all features working
5. Update status page

## Support

For deployment issues:
- Check service status pages
- Review documentation
- Contact support teams
- Check GitHub issues

## Next Steps

After deployment:
1. Set up monitoring
2. Configure alerts
3. Plan scaling strategy
4. Schedule backups
5. Document procedures
