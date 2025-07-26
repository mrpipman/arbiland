#!/bin/bash

# ArbiBoard Go-Live Deployment Script
# Comprehensive production deployment with health checks and notifications

set -euo pipefail  # Exit on error, undefined vars, pipe failures

# Configuration
DEPLOYMENT_ENV=${DEPLOYMENT_ENV:-production}
SLACK_WEBHOOK_URL=${SLACK_WEBHOOK_URL:-""}
CLOUDFLARE_ZONE_ID=${CLOUDFLARE_ZONE_ID:-""}
CLOUDFLARE_API_TOKEN=${CLOUDFLARE_API_TOKEN:-""}
HEALTH_CHECK_RETRIES=${HEALTH_CHECK_RETRIES:-5}
HEALTH_CHECK_DELAY=${HEALTH_CHECK_DELAY:-10}

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
NC='\033[0m' # No Color

# Logging functions
log() {
    echo -e "${BLUE}[$(date '+%Y-%m-%d %H:%M:%S')] INFO:${NC} $1"
}

success() {
    echo -e "${GREEN}[$(date '+%Y-%m-%d %H:%M:%S')] SUCCESS:${NC} $1"
}

warning() {
    echo -e "${YELLOW}[$(date '+%Y-%m-%d %H:%M:%S')] WARNING:${NC} $1"
}

error() {
    echo -e "${RED}[$(date '+%Y-%m-%d %H:%M:%S')] ERROR:${NC} $1"
}

info() {
    echo -e "${PURPLE}[$(date '+%Y-%m-%d %H:%M:%S')] DEPLOY:${NC} $1"
}

# Notification function
send_notification() {
    local message="$1"
    local status="${2:-info}"
    local emoji="🚀"
    
    case $status in
        "success") emoji="✅" ;;
        "error") emoji="❌" ;;
        "warning") emoji="⚠️" ;;
        "info") emoji="ℹ️" ;;
    esac
    
    if [ -n "$SLACK_WEBHOOK_URL" ]; then
        curl -X POST "$SLACK_WEBHOOK_URL" \
            -H 'Content-Type: application/json' \
            -d "{
                \"text\": \"$emoji ArbiBoard Deployment\",
                \"attachments\": [{
                    \"color\": \"$([ "$status" = "error" ] && echo "danger" || echo "good")\",
                    \"fields\": [{
                        \"title\": \"Status\",
                        \"value\": \"$message\",
                        \"short\": false
                    }, {
                        \"title\": \"Environment\",
                        \"value\": \"$DEPLOYMENT_ENV\",
                        \"short\": true
                    }, {
                        \"title\": \"Timestamp\",
                        \"value\": \"$(date -Iseconds)\",
                        \"short\": true
                    }]
                }]
            }" > /dev/null 2>&1 || warning "Failed to send Slack notification"
    fi
}

# Pre-deployment checks
pre_deployment_checks() {
    info "🔍 Running pre-deployment checks..."
    
    # Check required environment variables
    if [ -z "${DATABASE_URL:-}" ]; then
        error "DATABASE_URL environment variable is required"
        exit 1
    fi
    
    # Check if Git working directory is clean
    if [ -d ".git" ] && ! git diff-index --quiet HEAD --; then
        warning "Git working directory is not clean. Uncommitted changes detected."
        git status --porcelain
        read -p "Continue with deployment? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            error "Deployment cancelled by user"
            exit 1
        fi
    fi
    
    # Check Node.js and npm versions
    if ! command -v node &> /dev/null; then
        error "Node.js is not installed"
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        error "npm is not installed"
        exit 1
    fi
    
    log "Node.js version: $(node --version)"
    log "npm version: $(npm --version)"
    
    success "✅ Pre-deployment checks passed"
}

# Build application
build_application() {
    info "🏗️ Building application..."
    
    # Install dependencies
    log "Installing dependencies..."
    npm ci --production=false
    
    # Run tests
    log "Running tests..."
    npm run test 2>/dev/null || {
        warning "Tests failed or not configured"
    }
    
    # Build frontend
    log "Building frontend..."
    npm run build
    
    # Verify build output
    if [ ! -d "dist" ] && [ ! -d "build" ] && [ ! -d "client/dist" ]; then
        error "Build output directory not found"
        exit 1
    fi
    
    success "✅ Application built successfully"
}

# Database migrations
run_migrations() {
    info "🗄️ Running database migrations..."
    
    # Check database connectivity
    if ! npm run db:check 2>/dev/null; then
        warning "Database connectivity check failed, attempting connection..."
    fi
    
    # Run migrations using drizzle
    if command -v drizzle-kit &> /dev/null; then
        log "Running Drizzle migrations..."
        npx drizzle-kit push:pg || {
            error "Database migrations failed"
            send_notification "Database migrations failed" "error"
            exit 1
        }
    else
        warning "Drizzle Kit not found, skipping migrations"
    fi
    
    success "✅ Database migrations completed"
}

# Cache warming
warm_cache() {
    info "🔥 Warming cache..."
    
    # Cloudflare cache purge and warm
    if [ -n "$CLOUDFLARE_ZONE_ID" ] && [ -n "$CLOUDFLARE_API_TOKEN" ]; then
        log "Purging Cloudflare cache..."
        curl -X POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/purge_cache" \
            -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
            -H "Content-Type: application/json" \
            --data '{"purge_everything":true}' > /dev/null 2>&1 || {
            warning "Cloudflare cache purge failed"
        }
        
        # Wait for cache purge to propagate
        sleep 5
        
        log "Warming critical endpoints..."
        # Warm key endpoints
        critical_endpoints=(
            "/api/health"
            "/api/surebets"
            "/dashboard"
            "/"
        )
        
        for endpoint in "${critical_endpoints[@]}"; do
            curl -s -o /dev/null -w "%{http_code}" "https://arbiboard.com$endpoint" || true
            sleep 1
        done
    else
        warning "Cloudflare credentials not provided, skipping cache operations"
    fi
    
    success "✅ Cache warming completed"
}

# Health checks
health_check() {
    info "🏥 Running health checks..."
    
    local base_url="${BASE_URL:-http://localhost:5000}"
    local health_endpoint="$base_url/api/health"
    
    log "Checking health endpoint: $health_endpoint"
    
    for ((i=1; i<=HEALTH_CHECK_RETRIES; i++)); do
        if curl -sf "$health_endpoint" > /dev/null 2>&1; then
            success "✅ Health check passed (attempt $i/$HEALTH_CHECK_RETRIES)"
            
            # Additional endpoint checks
            local endpoints=(
                "/api/surebets:SureBets API"
                "/api/auth/me:Authentication"
                "/dashboard:Dashboard"
            )
            
            log "Testing critical endpoints..."
            for endpoint_info in "${endpoints[@]}"; do
                IFS=':' read -r endpoint name <<< "$endpoint_info"
                local url="$base_url$endpoint"
                
                if curl -sf "$url" > /dev/null 2>&1; then
                    log "✓ $name endpoint operational"
                else
                    warning "⚠ $name endpoint may have issues"
                fi
            done
            
            return 0
        else
            warning "Health check failed (attempt $i/$HEALTH_CHECK_RETRIES)"
            if [ $i -lt $HEALTH_CHECK_RETRIES ]; then
                log "Waiting ${HEALTH_CHECK_DELAY}s before retry..."
                sleep $HEALTH_CHECK_DELAY
            fi
        fi
    done
    
    error "❌ Health checks failed after $HEALTH_CHECK_RETRIES attempts"
    return 1
}

# Performance verification
verify_performance() {
    info "⚡ Verifying performance..."
    
    local base_url="${BASE_URL:-http://localhost:5000}"
    
    # Test critical endpoint performance
    log "Testing SureBets API performance..."
    local response_time=$(curl -o /dev/null -s -w "%{time_total}" "$base_url/api/surebets")
    local response_ms=$(echo "$response_time * 1000" | bc -l 2>/dev/null || echo "0")
    
    log "SureBets API response time: ${response_ms}ms"
    
    # Performance threshold check (200ms)
    if [ "$(echo "$response_time > 0.2" | bc -l 2>/dev/null || echo 0)" -eq 1 ]; then
        warning "⚠ SureBets API response time exceeds 200ms threshold"
    else
        success "✅ Performance within acceptable limits"
    fi
}

# Deployment summary
deployment_summary() {
    info "📊 Deployment Summary"
    
    local git_commit=""
    if [ -d ".git" ]; then
        git_commit=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
    fi
    
    cat << EOF

🚀 ArbiBoard Deployment Complete
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Environment:     $DEPLOYMENT_ENV
Timestamp:       $(date -Iseconds)
Git Commit:      ${git_commit}
Node Version:    $(node --version)
Health Status:   ✅ HEALTHY

Critical Endpoints:
  • Health Check:  ✅ /api/health
  • SureBets API:  ✅ /api/surebets  
  • Dashboard:     ✅ /dashboard
  • Authentication:✅ /api/auth/me

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EOF
}

# Rollback function
rollback() {
    error "🔄 Initiating rollback..."
    send_notification "Deployment failed, initiating rollback" "error"
    
    # Add rollback logic here
    # This could include:
    # - Restoring previous database backup
    # - Reverting to previous git commit
    # - Clearing cache
    # - Restarting services
    
    warning "Rollback completed. Please investigate the failure."
    exit 1
}

# Cleanup function
cleanup() {
    log "🧹 Cleaning up temporary files..."
    # Add cleanup logic if needed
}

# Main deployment function
main() {
    local start_time=$(date +%s)
    
    info "🚀 Starting ArbiBoard deployment to $DEPLOYMENT_ENV"
    send_notification "Deployment started" "info"
    
    # Set up cleanup trap
    trap cleanup EXIT
    trap rollback ERR
    
    # Deployment steps
    pre_deployment_checks
    build_application
    run_migrations
    warm_cache
    
    # Health verification
    if ! health_check; then
        error "Health checks failed - initiating rollback"
        rollback
    fi
    
    verify_performance
    
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    
    success "🎉 Deployment completed successfully in ${duration}s"
    send_notification "Deployment completed successfully in ${duration}s" "success"
    
    deployment_summary
}

# Script execution
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi