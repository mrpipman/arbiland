# TaskFlow PWA - Production-Ready Sports Betting Platform

TaskFlow è una Progressive Web Application (PWA) completa per sports betting con architettura enterprise-grade, costruita con React TypeScript, Node.js Express backend, e infrastruttura DevOps production-ready.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Docker & Docker Compose (opzionale)
- Redis (per production)

### Development Setup
```bash
# Clone repository
git clone <repository-url>
cd taskflow

# Install dependencies
npm install

# Setup environment
cp .env.template .env
# Configure DATABASE_URL and other environment variables

# Start development server
npm run dev
```

### Production Deployment

#### Option 1: Docker (Raccomandato)
```bash
# Build and start with Docker Compose
docker-compose up -d

# Or build and deploy manually
docker build -t taskflow .
docker run -p 5000:5000 taskflow
```

#### Option 2: Kubernetes (Enterprise)
```bash
# Deploy with Helm
helm upgrade --install taskflow ./k8s/helm-chart

# Or use npm script
npm run k8s:deploy
```

#### Option 3: Traditional Deployment
```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 🏗 Architecture Overview

### Frontend Stack
- **React 18** con TypeScript
- **Shadcn/ui** components + Tailwind CSS
- **TanStack Query** per server state management
- **Wouter** per routing
- **Framer Motion** per animazioni
- **PWA** con service worker e offline support

### Backend Stack
- **Node.js** con Express.js
- **TypeScript** con ES modules
- **Drizzle ORM** con PostgreSQL
- **Redis** per rate limiting e caching
- **Socket.io** per real-time updates
- **Prometheus** metrics integration

### DevOps Infrastructure
- **GitHub Actions** CI/CD pipeline
- **Docker** multi-stage builds
- **Kubernetes** con Helm Charts
- **Prometheus + Grafana** monitoring
- **OWASP ZAP** security scanning
- **Automated backup** con disaster recovery

## 📋 Features

### Core Features
- ✅ **Authentication** con email/password
- ✅ **SureBet Scanner** con real-time arbitrage detection
- ✅ **Dutch Matcher** con Kelly Criterion optimization
- ✅ **Admin Dashboard** con CRUD management
- ✅ **Rate Limiting** avanzato con Redis Cluster
- ✅ **Real-time Notifications** multi-channel

### Advanced Features
- ✅ **Gamification** con achievement system
- ✅ **Community** con leaderboards e badges
- ✅ **Analytics** con predictive insights
- ✅ **Mobile App** con Capacitor
- ✅ **Chrome Extension** per bet placement
- ✅ **Multilingual** support (8 lingue)

### Enterprise Features
- ✅ **gRPC Microservices** architecture
- ✅ **Circuit Breaker** patterns
- ✅ **OpenAPI/Swagger** documentation
- ✅ **Compliance** (GDPR, KYC)
- ✅ **Monitoring** e alerting
- ✅ **Backup** e disaster recovery

## 🛠 Scripts Available

### Development
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run check            # TypeScript type checking
```

### Database
```bash
npm run db:push          # Push schema changes to database
```

### Testing
```bash
npm run test:unit        # Run unit tests with Vitest
npm run test:e2e         # Run end-to-end tests with Playwright
npm run test:unit:watch  # Watch mode for unit tests
npm run test:e2e:ui      # Playwright UI mode
```

### Code Quality
```bash
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run type-check       # TypeScript type checking
```

### Security & Audit
```bash
npm run security:audit   # NPM security audit
```

### Deployment
```bash
npm run docker:build     # Build Docker image
npm run docker:run       # Run Docker container
npm run k8s:deploy       # Deploy to Kubernetes
```

### Operations
```bash
npm run backup           # Run database backup
npm run backup:test      # Test disaster recovery
npm run go-live          # Execute go-live procedure
```

## 🔧 Configuration

### Environment Variables

#### Required
```bash
DATABASE_URL=postgresql://user:password@host:port/database
```

#### Optional
```bash
# Redis (for production)
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-jwt-secret

# External APIs
ODDS_API_KEY=your-odds-api-key
BETFAIR_API_KEY=your-betfair-key
PINNACLE_API_KEY=your-pinnacle-key

# Notifications
SENDGRID_API_KEY=your-sendgrid-key
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
ONESIGNAL_APP_ID=your-onesignal-id

# Payments
STRIPE_SECRET_KEY=sk_test_...
VITE_STRIPE_PUBLIC_KEY=pk_test_...

# Monitoring
SLACK_WEBHOOK_URL=https://hooks.slack.com/...
```

### Configuration Files
- `drizzle.config.ts` - Database configuration
- `vite.config.ts` - Build configuration
- `docker-compose.yml` - Docker services
- `k8s/helm-chart/values.yaml` - Kubernetes configuration

## 📊 Monitoring

### Health Checks
```bash
# Application health
curl http://localhost:5000/api/health

# Prometheus metrics
curl http://localhost:5000/metrics

# Rate limit status
curl http://localhost:5000/api/rate-limit-status
```

### Dashboards
- **Grafana**: Real-time system metrics
- **Admin Panel**: Application metrics
- **Swagger UI**: API documentation at `/docs`

## 🧪 Testing

### Unit Tests
```bash
# Run all unit tests
npm run test:unit

# Run specific test file
npx vitest tests/unit/kelly-criterion.test.ts

# Watch mode
npm run test:unit:watch
```

### End-to-End Tests
```bash
# Run all E2E tests
npm run test:e2e

# Run specific browser
npx playwright test --project=chromium

# Debug mode
npm run test:e2e:ui
```

### Performance Tests
```bash
# Run k6 load tests
k6 run tests/performance/load-test.js

# With custom configuration
BASE_URL=http://production.example.com k6 run tests/performance/load-test.js
```

## 🔒 Security

### Security Features
- **Rate Limiting** con sliding window algorithm
- **Input Validation** con Zod schemas
- **XSS Protection** con Content Security Policy
- **CSRF Protection** con tokens
- **SQL Injection** prevention con parameterized queries
- **Authentication** con JWT tokens

### Security Scanning
```bash
# OWASP ZAP scan
docker run -t zaproxy/zap-stable zap-baseline.py -t http://localhost:5000

# Dependency audit
npm audit

# Security lint
npx eslint --config .eslintrc.js
```

## 📱 Mobile Deployment

### Prerequisites
```bash
# Install Capacitor CLI
npm install -g @capacitor/cli

# Install platform tools
# Android: Android Studio + Android SDK
# iOS: Xcode (macOS only)
```

### Build Mobile Apps
```bash
# Build web assets
npm run build

# Sync to native projects
npx cap sync

# Open in native IDE
npx cap open android
npx cap open ios
```

## 🚀 Production Checklist

### Pre-Deployment
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] SSL certificates installed
- [ ] DNS records configured
- [ ] Backup system tested
- [ ] Monitoring alerts configured

### Deployment
- [ ] Blue-green deployment executed
- [ ] Health checks passing
- [ ] Performance metrics within SLA
- [ ] Security scan completed
- [ ] Rollback plan ready

### Post-Deployment
- [ ] User acceptance testing
- [ ] Performance monitoring active
- [ ] Error tracking enabled
- [ ] Backup verification
- [ ] Documentation updated

## 📚 Documentation

- **API Documentation**: `/docs` (Swagger UI)
- **Architecture**: `DEVOPS_SUMMARY.md`
- **Deployment Guide**: `DEPLOYMENT_GUIDE.md`
- **Mobile Guide**: `MOBILE_DEPLOYMENT.md`
- **Project Overview**: `replit.md`

## 🤝 Contributing

### Development Workflow
1. Fork repository
2. Create feature branch
3. Make changes with tests
4. Run quality checks
5. Submit pull request

### Code Standards
- **TypeScript** strict mode
- **ESLint** configuration enforced
- **Prettier** code formatting
- **Test coverage** > 80%
- **Security** scanning required

## 📞 Support

### Getting Help
- **Documentation**: Check docs first
- **Issues**: GitHub issue tracker
- **Security**: Report privately
- **General**: Community discussions

### Troubleshooting
- Check logs: `docker logs taskflow`
- Verify health: `curl /api/health`
- Monitor metrics: Grafana dashboards
- Database status: `npm run db:check`

## 📜 License

MIT License - see LICENSE file for details.

---

**TaskFlow** - Powered by React, TypeScript, Node.js, PostgreSQL, and enterprise-grade DevOps infrastructure.