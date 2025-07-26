#!/bin/bash

# Audit Logs Monthly Cleanup Script
# Automatically removes audit logs older than 90 days for data retention compliance
# Run this script monthly via cron job

set -e  # Exit on any error

# Configuration
RETENTION_DAYS=${RETENTION_DAYS:-90}
LOG_FILE="/tmp/audit_cleanup_$(date +%Y%m%d_%H%M%S).log"
DATABASE_URL=${DATABASE_URL:-""}

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${BLUE}[$(date '+%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" | tee -a "$LOG_FILE"
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1" | tee -a "$LOG_FILE"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1" | tee -a "$LOG_FILE"
}

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
    error "DATABASE_URL environment variable is not set"
    exit 1
fi

log "Starting audit logs cleanup process"
log "Retention period: $RETENTION_DAYS days"
log "Database URL: ${DATABASE_URL:0:20}..." # Show only first 20 chars for security

# Calculate cutoff date
CUTOFF_DATE=$(date -d "$RETENTION_DAYS days ago" '+%Y-%m-%d %H:%M:%S')
log "Cutoff date: $CUTOFF_DATE"

# Create SQL script for cleanup
CLEANUP_SQL=$(cat << EOF
-- Audit Logs Cleanup Script
-- Remove entries older than $RETENTION_DAYS days

BEGIN;

-- Count records to be deleted (for reporting)
SELECT 
    COUNT(*) as records_to_delete,
    MIN(timestamp) as oldest_record,
    MAX(timestamp) as newest_record_in_deletion
FROM audit_logs 
WHERE timestamp < '$CUTOFF_DATE';

-- Perform the actual deletion
DELETE FROM audit_logs 
WHERE timestamp < '$CUTOFF_DATE';

-- Get final statistics
SELECT 
    COUNT(*) as remaining_records,
    MIN(timestamp) as oldest_remaining,
    MAX(timestamp) as newest_remaining
FROM audit_logs;

COMMIT;
EOF
)

# Execute cleanup
log "Executing cleanup SQL..."

# Use psql to execute the cleanup
if command -v psql >/dev/null 2>&1; then
    echo "$CLEANUP_SQL" | psql "$DATABASE_URL" 2>&1 | tee -a "$LOG_FILE"
    
    if [ $? -eq 0 ]; then
        success "Cleanup completed successfully"
    else
        error "Cleanup failed"
        exit 1
    fi
else
    error "psql command not found. Please install PostgreSQL client tools."
    exit 1
fi

# Archive the cleanup log
LOG_ARCHIVE_DIR="/var/log/audit_cleanup"
if [ ! -d "$LOG_ARCHIVE_DIR" ]; then
    mkdir -p "$LOG_ARCHIVE_DIR" 2>/dev/null || {
        warning "Could not create log archive directory. Using /tmp instead."
        LOG_ARCHIVE_DIR="/tmp"
    }
fi

# Move log to archive
ARCHIVE_LOG="$LOG_ARCHIVE_DIR/cleanup_$(date +%Y%m%d_%H%M%S).log"
mv "$LOG_FILE" "$ARCHIVE_LOG" 2>/dev/null || {
    warning "Could not move log to archive directory"
}

success "Audit logs cleanup completed. Log saved to: $ARCHIVE_LOG"

# Optional: Send notification (if notification service is available)
if command -v curl >/dev/null 2>&1 && [ ! -z "$NOTIFICATION_WEBHOOK" ]; then
    log "Sending cleanup notification..."
    curl -X POST "$NOTIFICATION_WEBHOOK" \
        -H "Content-Type: application/json" \
        -d "{
            \"message\": \"Audit logs cleanup completed successfully\",
            \"retention_days\": $RETENTION_DAYS,
            \"cutoff_date\": \"$CUTOFF_DATE\",
            \"timestamp\": \"$(date -Iseconds)\"
        }" \
        >> "$ARCHIVE_LOG" 2>&1 || warning "Failed to send notification"
fi

log "Cleanup process finished"

# Optional: Vacuum the database to reclaim space
if [ "$VACUUM_AFTER_CLEANUP" = "true" ]; then
    log "Running VACUUM to reclaim disk space..."
    echo "VACUUM ANALYZE audit_logs;" | psql "$DATABASE_URL" 2>&1 | tee -a "$ARCHIVE_LOG"
    success "Database vacuum completed"
fi

exit 0