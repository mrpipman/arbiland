# TaskFlow PWA - Production Deployment Guide

## Overview
This guide covers the complete production deployment process for the TaskFlow sports betting PWA, including security hardening, monitoring setup, and CI/CD pipeline configuration.

## Prerequisites

### Required Accounts & API Keys
1. **Google Analytics 4** - Get measurement ID from [analytics.google.com](https://analytics.google.com)
2. **Sentry** - Create account at [sentry.io](https://sentry.io) for error monitoring
3. **Mixpanel** (Optional) - Analytics at [mixpanel.com](https://mixpanel.com)
4. **UptimeRobot** (Optional) - Uptime monitoring at [uptimerobot.com](https://uptimerobot.com)
5. **OpenAI API** - Required for AI features at [platform.openai.com](https://platform.openai.com)

## Environment Configuration

### 1. Copy Environment Template
```bash
cp .env.template .env
```

### 2. Configure Required Variables
Edit `.env` with your production values:

#### Essential Configuration
```env
DATABASE_URL=postgresql://user:password@host:5432/database_name
OPENAI_API_KEY=sk-your-openai-api-key
SESSION_SECRET=your-very-long-random-session-secret-minimum-32-characters
```

#### Analytics & Monitoring
```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
VITE_MIXPANEL_TOKEN=your_mixpanel_token_here
```

#### Security Configuration
```env
VALID_API_KEYS=production_key_1,production_key_2
ALLOWED_ORIGINS=https://your-domain.com,https://your-app.replit.app
```

## Replit Secrets Configuration

### Step 1: Add Secrets in Replit
Go to your Replit project → Secrets tab and add:

1. **DATABASE_URL** - Your PostgreSQL connection string
2. **OPENAI_API_KEY** - OpenAI API key for AI features
3. **VITE_GA_MEASUREMENT_ID** - Google Analytics measurement ID
4. **VITE_SENTRY_DSN** - Sentry DSN for error tracking
5. **VITE_MIXPANEL_TOKEN** - Mixpanel token (optional)
6. **SESSION_SECRET** - Strong random session secret
7. **VALID_API_KEYS** - Comma-separated production API keys
8. **ALLOWED_ORIGINS** - Comma-separated allowed domains

### Step 2: Monitoring Secrets (Optional)
9. **DISCORD_WEBHOOK_URL** - Discord notifications
10. **UPTIMEROBOT_API_KEY** - Uptime monitoring
11. **ERROR_REPORTING_WEBHOOK** - Custom error webhook

## GitHub Actions CI/CD Setup

### Step 1: Repository Secrets
Add these secrets to your GitHub repository (Settings → Secrets):

```
DATABASE_URL
OPENAI_API_KEY
VITE_GA_MEASUREMENT_ID
VITE_SENTRY_DSN
VITE_MIXPANEL_TOKEN
REPL_ID
REPLIT_TOKEN
DISCORD_WEBHOOK_URL
UPTIMEROBOT_API_KEY
```

### Step 2: Enable Actions
The `.github/workflows/deploy.yml` file is already configured for:
- ✅ Automated testing on push/PR
- ✅ Security auditing
- ✅ Secret scanning
- ✅ Production deployment to Replit
- ✅ Database migrations
- ✅ Uptime monitoring registration

## Security Hardening

### 1. Content Security Policy
The app includes production-ready CSP headers:
- Script sources: self, Google Analytics, Sentry
- Style sources: self, Google Fonts
- Connect sources: self, OpenAI API, Sentry, WebSocket

### 2. Rate Limiting
Implemented tiered rate limiting:
- Public endpoints: 1000/hour
- Standard API: 100/15min
- Authentication: 5/15min
- Admin endpoints: 200/15min
- Betting actions: 50/15min

### 3. Input Sanitization
- XSS protection on all inputs
- SQL injection prevention via Drizzle ORM
- Request validation with Zod schemas

## Monitoring & Analytics Setup

### 1. Health Monitoring
Monitor these endpoints:
- `GET /health` - Basic health check
- `GET /api/monitoring/status` - Detailed system status
- `GET /metrics` - Prometheus metrics

### 2. Error Tracking
Sentry automatically tracks:
- JavaScript errors
- API failures
- Performance issues
- User sessions

### 3. Business Analytics
Google Analytics tracks:
- Page views and user journeys
- Betting actions and conversions
- Feature usage patterns
- Performance metrics

## Domain & SSL Configuration

### 1. Custom Domain (Optional)
1. Purchase domain from registrar
2. Point DNS to Replit:
   ```
   CNAME: your-app.replit.app
   ```
3. Configure in Replit project settings

### 2. SSL Certificate
Replit automatically provides:
- Free SSL certificates
- HTTP to HTTPS redirects
- Modern TLS configuration

## Database Deployment

### 1. Production Database
Recommended providers:
- **Neon** - Serverless PostgreSQL (recommended)
- **Supabase** - PostgreSQL with extras
- **Railway** - Simple PostgreSQL hosting

### 2. Database Migrations
```bash
# Run migrations
npm run db:push

# Generate new migrations (if schema changes)
npm run db:generate
```

## Performance Optimization

### 1. Build Optimization
Production build includes:
- Code splitting and tree shaking
- Asset compression
- Service worker caching
- Critical CSS inlining

### 2. Caching Strategy
- Static assets: 1 year cache
- API responses: 5 minutes cache
- Service worker: Cache-first for critical resources

### 3. CDN Configuration (Optional)
For global performance:
- Cloudflare (free tier available)
- AWS CloudFront
- Vercel Edge Network

## Mobile App Deployment

### 1. Android Deployment
```bash
# Build for Android
npm run build
npx cap sync android
npx cap open android
# Follow Android Studio build process
```

### 2. iOS Deployment
```bash
# Build for iOS
npm run build
npx cap sync ios
npx cap open ios
# Follow Xcode build process
```

## Testing & Validation

### 1. Pre-deployment Checklist
- [ ] All environment variables configured
- [ ] Database connection working
- [ ] API keys valid and tested
- [ ] Analytics tracking verified
- [ ] Error monitoring active
- [ ] Security headers configured
- [ ] Rate limiting functional

### 2. Health Check Commands
```bash
# Test health endpoint
curl https://your-app.replit.app/health

# Test API functionality
curl https://your-app.replit.app/api/get_surebets

# Check monitoring status
curl https://your-app.replit.app/api/monitoring/status
```

### 3. Load Testing
```bash
# Simple load test
for i in {1..100}; do
  curl -s https://your-app.replit.app/health &
done
wait
```

## Troubleshooting

### Common Issues

1. **Database Connection Fails**
   - Verify DATABASE_URL format
   - Check firewall settings
   - Ensure database server is running

2. **Analytics Not Tracking**
   - Verify measurement IDs
   - Check browser developer tools
   - Confirm CORS settings

3. **High Memory Usage**
   - Monitor `/api/monitoring/status`
   - Check for memory leaks
   - Review Redis connection pool

4. **Rate Limiting Issues**
   - Check Redis connectivity
   - Review rate limit configuration
   - Monitor CPU usage effects

### Support Resources
- Replit Documentation: [docs.replit.com](https://docs.replit.com)
- Deployment Status: `https://your-app.replit.app/api/monitoring/status`
- Error Logs: Sentry dashboard
- Performance: Google Analytics dashboard

## Maintenance

### Regular Tasks
1. **Weekly**
   - Review error rates in Sentry
   - Check uptime statistics
   - Monitor database performance

2. **Monthly**
   - Update dependencies
   - Review security audit
   - Analyze user analytics

3. **Quarterly**
   - Rotate API keys
   - Review access logs
   - Performance optimization review

---

## Quick Start Commands

```bash
# Build for production
npm run build

# Deploy to production
npm run deploy

# Health check
npm run health:check

# Security audit
npm run security:audit
```

This deployment guide ensures a production-ready, secure, and monitored sports betting PWA with comprehensive analytics and error tracking.