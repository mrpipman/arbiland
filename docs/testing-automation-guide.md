# ArbiBoard Testing & Automation Guide

## Overview

ArbiBoard includes a comprehensive testing and automation infrastructure designed for enterprise-grade production deployment. This guide covers all automated testing, deployment, and continuous innovation systems.

## E2E Testing Suite (Playwright)

### File: `tests/e2e.spec.ts`

**Complete User Journey Testing:**
- Signup → Login → SureBets → Place Bet → Token Mint workflow
- Authentication flow validation with protected routes
- API endpoint health checks
- Responsive design validation across viewports
- Error handling validation
- Security headers validation
- Accessibility (a11y) compliance testing

**Key Features:**
- Real-time WebSocket connection testing
- Performance monitoring (loading times under 3s)
- Mobile and desktop viewport testing
- Network error simulation and handling
- Database connectivity validation

**Usage:**
```bash
npx playwright test
npx playwright test --headed  # with browser UI
npx playwright test --debug   # debug mode
```

## Load Testing (k6)

### File: `load-test.js`

**Performance Testing Scenarios:**

1. **SureBets API Load Test** - Target 10,000 RPS
   - 95th percentile latency < 200ms
   - Error rate < 1%
   - 5-minute sustained load

2. **Mixed Endpoints Test** - Realistic user simulation
   - Authentication flow testing
   - Multiple API endpoint validation
   - Ramping VUs from 100 to 2,000 users

3. **WebSocket Connection Test**
   - 500 concurrent connections
   - Real-time update validation

4. **Authentication Flow Test**
   - Signup/login performance
   - 200 concurrent users

**Key Metrics:**
- Response time thresholds
- Error rate monitoring
- Custom performance metrics
- Comprehensive reporting

**Usage:**
```bash
k6 run load-test.js
k6 run --vus 1000 --duration 2m load-test.js
```

## Deployment Automation

### File: `scripts/go_live.sh`

**Go-Live Process:**

1. **Pre-deployment Checks**
   - Environment variable validation
   - Git status verification
   - Node.js/npm version checks

2. **Build Process**
   - Dependency installation
   - Test execution
   - Frontend build verification

3. **Database Operations**
   - Connectivity testing
   - Drizzle migrations execution

4. **Cache Management**
   - Cloudflare cache purging
   - Critical endpoint warming

5. **Health Verification**
   - Multi-retry health checks
   - Critical endpoint validation
   - Performance verification

6. **Notifications**
   - Slack integration
   - Deployment summary
   - Rollback capabilities

**Usage:**
```bash
./scripts/go_live.sh
DEPLOYMENT_ENV=staging ./scripts/go_live.sh
```

**Environment Variables:**
- `DEPLOYMENT_ENV` - Target environment
- `SLACK_WEBHOOK_URL` - Slack notifications
- `CLOUDFLARE_ZONE_ID` - CDN management
- `CLOUDFLARE_API_TOKEN` - CDN authentication
- `BASE_URL` - Application URL for health checks

## Disaster Recovery

### File: `scripts/restore_db.sh`

**Database Restoration Features:**

1. **Backup Management**
   - S3 backup listing
   - Date-based restoration
   - Latest backup recovery

2. **Safety Features**
   - Pre-restore backup creation
   - Test-only mode
   - Force restore option

3. **Validation**
   - Database connectivity testing
   - Critical table verification
   - Data integrity checks
   - Application connectivity validation

**Usage:**
```bash
./scripts/restore_db.sh -l                    # List backups
./scripts/restore_db.sh -d 2024-01-15         # Restore from date
./scripts/restore_db.sh -t backup_file.sql    # Test mode
./scripts/restore_db.sh -f                    # Force restore
```

**Environment Variables:**
- `BACKUP_BUCKET` - S3 backup bucket
- `AWS_REGION` - AWS region
- `DATABASE_URL` - Target database
- `SLACK_WEBHOOK_URL` - Notifications

## Continuous Innovation

### File: `.github/workflows/weekly-gpt.yml`

**Automated Feature Suggestions:**

**Schedule:** Every Monday at 9:00 UTC

**Process:**
1. **Codebase Analysis**
   - Lines of code analysis
   - Recent commit history
   - Current feature extraction
   - Dependency analysis

2. **AI Feature Generation**
   - GPT-4o integration
   - Business impact assessment
   - Technical feasibility analysis
   - Implementation complexity estimation

3. **Issue Creation**
   - Automated GitHub issue creation
   - Standardized feature templates
   - Label classification
   - Summary issue generation

4. **Documentation**
   - Innovation log updates
   - Slack notifications
   - Metrics tracking

**Manual Trigger:**
```bash
# Trigger via GitHub Actions with custom prompt
gh workflow run weekly-gpt.yml -f custom_prompt="Suggest ML improvements"
```

**Required Secrets:**
- `OPENAI_API_KEY` - GPT-4 access
- `SLACK_WEBHOOK_URL` - Notifications

## Audit & Compliance

### File: `scripts/cleanup.sh`

**Data Retention Management:**

**Features:**
- 90-day audit log retention
- Automated monthly cleanup
- Pre-cleanup validation
- S3 backup archival
- Compliance reporting

**Cron Setup:**
```bash
# Monthly cleanup on 1st at 2 AM
0 2 1 * * /path/to/scripts/cleanup.sh
```

**Environment Variables:**
- `RETENTION_DAYS` - Retention period (default: 90)
- `DATABASE_URL` - Database connection
- `NOTIFICATION_WEBHOOK` - Alert webhook
- `VACUUM_AFTER_CLEANUP` - Database optimization

## Integration Testing

**Prerequisites:**
- Node.js 20+
- PostgreSQL database
- Redis (optional for caching tests)
- AWS CLI (for disaster recovery)
- k6 (for load testing)
- Playwright browsers

**Setup:**
```bash
# Install dependencies
npm ci

# Install Playwright browsers
npx playwright install

# Install k6 (macOS)
brew install k6

# Install k6 (Linux)
sudo apt-key adv --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6
```

## Monitoring & Alerting

**Health Check Endpoints:**
- `/api/health` - Basic health
- `/api/surebets` - Core functionality
- `/api/auth/me` - Authentication
- `/dashboard` - Frontend availability

**Performance Targets:**
- SureBets API: p95 < 200ms
- Mixed endpoints: p95 < 500ms
- Error rates: < 1% for critical paths
- Uptime: 99.9% SLA

**Alert Conditions:**
- Health check failures
- Performance degradation
- High error rates
- Database connectivity issues
- Cache unavailability

## Troubleshooting

**Common Issues:**

1. **E2E Test Failures**
   - Check database connectivity
   - Verify authentication endpoints
   - Ensure WebSocket server running

2. **Load Test Performance**
   - Monitor CPU/memory usage
   - Check database connection limits
   - Verify Redis availability

3. **Deployment Failures**
   - Validate environment variables
   - Check database migration status
   - Verify build output directories

4. **Disaster Recovery Issues**
   - Confirm AWS credentials
   - Check S3 bucket permissions
   - Validate backup file integrity

## Best Practices

1. **Regular Testing**
   - Run E2E tests before deployments
   - Execute load tests weekly
   - Monitor performance trends

2. **Backup Strategy**
   - Daily automated backups
   - Weekly full database exports
   - Monthly backup validation

3. **Deployment Safety**
   - Use staging environment
   - Enable rollback capabilities
   - Monitor post-deployment metrics

4. **Innovation Management**
   - Review AI suggestions weekly
   - Prioritize based on business impact
   - Track implementation success rates

## Security Considerations

- API keys stored in GitHub Secrets
- Database credentials encrypted
- S3 bucket access restricted
- Webhook URLs secured
- Audit logging enabled
- Compliance retention enforced

This comprehensive testing and automation infrastructure ensures ArbiBoard maintains enterprise-grade reliability, performance, and continuous improvement capabilities.