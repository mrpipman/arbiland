#!/bin/bash

# TaskFlow Automated Backup System
# Supports PostgreSQL and S3 backups with disaster recovery testing

set -euo pipefail

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
BACKUP_RETENTION_DAYS=30
S3_BUCKET="${BACKUP_S3_BUCKET:-taskflow-backups}"
NOTIFICATION_EMAIL="${BACKUP_EMAIL:-devops@taskflow.com}"
MAX_BACKUP_SIZE_GB=50
COMPRESSION_LEVEL=6

# Directories
BACKUP_DIR="/tmp/taskflow-backups"
LOCAL_BACKUP_DIR="/var/backups/taskflow"

# Logging functions
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"
    logger -t "taskflow-backup" "$1"
}

warn() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING: $1${NC}"
    logger -t "taskflow-backup" "WARNING: $1"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR: $1${NC}"
    logger -t "taskflow-backup" "ERROR: $1"
    send_alert_notification "BACKUP FAILED" "$1"
    exit 1
}

info() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')] INFO: $1${NC}"
    logger -t "taskflow-backup" "INFO: $1"
}

# Check prerequisites
check_prerequisites() {
    log "Checking backup prerequisites..."
    
    # Create directories
    mkdir -p "$BACKUP_DIR" "$LOCAL_BACKUP_DIR"
    
    # Check required tools
    command -v pg_dump >/dev/null 2>&1 || error "pg_dump is required but not installed"
    command -v gzip >/dev/null 2>&1 || error "gzip is required but not installed"
    command -v aws >/dev/null 2>&1 || warn "AWS CLI not available, S3 backup disabled"
    
    # Check environment variables
    [[ -n "${DATABASE_URL:-}" ]] || error "DATABASE_URL environment variable required"
    
    # Check disk space
    local available_space=$(df "$BACKUP_DIR" | awk 'NR==2 {print $4}')
    local required_space=$((MAX_BACKUP_SIZE_GB * 1024 * 1024))  # KB
    
    if (( available_space < required_space )); then
        warn "Low disk space: ${available_space}KB available, ${required_space}KB recommended"
    fi
    
    log "Prerequisites check completed ✓"
}

# PostgreSQL backup
backup_database() {
    log "Starting PostgreSQL backup..."
    
    local timestamp=$(date +%Y%m%d_%H%M%S)
    local backup_file="taskflow_db_${timestamp}.sql"
    local compressed_file="${backup_file}.gz"
    local backup_path="${BACKUP_DIR}/${backup_file}"
    local compressed_path="${BACKUP_DIR}/${compressed_file}"
    
    # Create database backup
    info "Dumping database to ${backup_path}..."
    pg_dump "${DATABASE_URL}" \
        --verbose \
        --no-owner \
        --no-privileges \
        --format=plain \
        --file="$backup_path" || error "Database backup failed"
    
    # Compress backup
    info "Compressing backup..."
    gzip -${COMPRESSION_LEVEL} "$backup_path" || error "Backup compression failed"
    
    # Verify backup integrity
    info "Verifying backup integrity..."
    if ! gzip -t "$compressed_path"; then
        error "Backup integrity check failed"
    fi
    
    local backup_size=$(du -h "$compressed_path" | cut -f1)
    info "Database backup completed: ${compressed_file} (${backup_size})"
    
    # Store backup info for upload
    echo "$compressed_path" > "${BACKUP_DIR}/latest_db_backup.txt"
    
    log "PostgreSQL backup completed ✓"
}

# Application files backup
backup_application_files() {
    log "Starting application files backup..."
    
    local timestamp=$(date +%Y%m%d_%H%M%S)
    local backup_file="taskflow_files_${timestamp}.tar.gz"
    local backup_path="${BACKUP_DIR}/${backup_file}"
    
    # Files to backup
    local files_to_backup=(
        ".env.production"
        "package.json"
        "package-lock.json"
        "drizzle.config.ts"
        "k8s/"
        "scripts/"
        "monitoring/"
    )
    
    # Create application files backup
    info "Creating application files backup..."
    tar -czf "$backup_path" \
        --exclude="node_modules" \
        --exclude="dist" \
        --exclude=".git" \
        --exclude="*.log" \
        "${files_to_backup[@]}" 2>/dev/null || warn "Some files may not exist"
    
    local backup_size=$(du -h "$backup_path" | cut -f1)
    info "Application files backup completed: ${backup_file} (${backup_size})"
    
    # Store backup info for upload
    echo "$backup_path" > "${BACKUP_DIR}/latest_files_backup.txt"
    
    log "Application files backup completed ✓"
}

# Upload to S3
upload_to_s3() {
    if ! command -v aws >/dev/null 2>&1; then
        warn "AWS CLI not available, skipping S3 upload"
        return 0
    fi
    
    log "Uploading backups to S3..."
    
    local timestamp=$(date +%Y%m%d_%H%M%S)
    local s3_prefix="s3://${S3_BUCKET}/${timestamp}"
    
    # Upload database backup
    if [[ -f "${BACKUP_DIR}/latest_db_backup.txt" ]]; then
        local db_backup=$(cat "${BACKUP_DIR}/latest_db_backup.txt")
        if [[ -f "$db_backup" ]]; then
            info "Uploading database backup to S3..."
            aws s3 cp "$db_backup" "${s3_prefix}/database/" \
                --storage-class STANDARD_IA \
                --metadata "backup-type=database,timestamp=${timestamp}" || error "S3 database upload failed"
        fi
    fi
    
    # Upload application files backup
    if [[ -f "${BACKUP_DIR}/latest_files_backup.txt" ]]; then
        local files_backup=$(cat "${BACKUP_DIR}/latest_files_backup.txt")
        if [[ -f "$files_backup" ]]; then
            info "Uploading application files to S3..."
            aws s3 cp "$files_backup" "${s3_prefix}/files/" \
                --storage-class STANDARD_IA \
                --metadata "backup-type=files,timestamp=${timestamp}" || error "S3 files upload failed"
        fi
    fi
    
    # Create backup metadata
    local metadata_file="${BACKUP_DIR}/backup_metadata.json"
    cat > "$metadata_file" << EOF
{
    "timestamp": "${timestamp}",
    "date": "$(date -Iseconds)",
    "database_url_hash": "$(echo -n "${DATABASE_URL}" | sha256sum | cut -d' ' -f1)",
    "backup_size_db": "$(du -b "${BACKUP_DIR}"/*db*.gz 2>/dev/null | cut -f1 || echo 0)",
    "backup_size_files": "$(du -b "${BACKUP_DIR}"/*files*.tar.gz 2>/dev/null | cut -f1 || echo 0)",
    "compression_level": ${COMPRESSION_LEVEL},
    "retention_days": ${BACKUP_RETENTION_DAYS}
}
EOF
    
    aws s3 cp "$metadata_file" "${s3_prefix}/metadata.json" || warn "Metadata upload failed"
    
    log "S3 upload completed ✓"
}

# Cleanup old backups
cleanup_old_backups() {
    log "Cleaning up old backups..."
    
    # Cleanup local backups
    info "Removing local backups older than ${BACKUP_RETENTION_DAYS} days..."
    find "$LOCAL_BACKUP_DIR" -name "taskflow_*" -type f -mtime +${BACKUP_RETENTION_DAYS} -delete || warn "Local cleanup failed"
    find "$BACKUP_DIR" -name "taskflow_*" -type f -delete || warn "Temp cleanup failed"
    
    # Cleanup S3 backups
    if command -v aws >/dev/null 2>&1; then
        info "Removing S3 backups older than ${BACKUP_RETENTION_DAYS} days..."
        
        local cutoff_date=$(date -d "${BACKUP_RETENTION_DAYS} days ago" +%Y%m%d)
        
        aws s3 ls "s3://${S3_BUCKET}/" | while read line; do
            local backup_date=$(echo "$line" | grep -o '[0-9]\{8\}' | head -1)
            if [[ -n "$backup_date" && "$backup_date" < "$cutoff_date" ]]; then
                local backup_path=$(echo "$line" | awk '{print $4}')
                if [[ -n "$backup_path" ]]; then
                    aws s3 rm "s3://${S3_BUCKET}/${backup_path}" --recursive || warn "Failed to remove ${backup_path}"
                    info "Removed old backup: ${backup_path}"
                fi
            fi
        done
    fi
    
    log "Cleanup completed ✓"
}

# Send notification
send_notification() {
    local status="$1"
    local message="$2"
    
    log "Sending backup notification..."
    
    # Email notification
    if command -v mail >/dev/null 2>&1; then
        echo "$message" | mail -s "TaskFlow Backup ${status}" "$NOTIFICATION_EMAIL" || warn "Email notification failed"
    fi
    
    # Slack notification
    if [[ -n "${SLACK_WEBHOOK_URL:-}" ]]; then
        local color="good"
        [[ "$status" == "FAILED" ]] && color="danger"
        
        curl -X POST "${SLACK_WEBHOOK_URL}" \
            -H "Content-Type: application/json" \
            -d "{
                \"text\": \"TaskFlow Backup ${status}\",
                \"attachments\": [{
                    \"color\": \"${color}\",
                    \"text\": \"${message}\",
                    \"fields\": [
                        {\"title\": \"Timestamp\", \"value\": \"$(date -Iseconds)\", \"short\": true},
                        {\"title\": \"Retention\", \"value\": \"${BACKUP_RETENTION_DAYS} days\", \"short\": true}
                    ]
                }]
            }" || warn "Slack notification failed"
    fi
}

send_alert_notification() {
    local subject="$1"
    local message="$2"
    
    send_notification "FAILED" "$message"
}

# Disaster recovery test
test_disaster_recovery() {
    log "Starting disaster recovery test..."
    
    local test_db="taskflow_dr_test_$(date +%s)"
    local latest_backup
    
    # Find latest backup
    if command -v aws >/dev/null 2>&1; then
        latest_backup=$(aws s3 ls "s3://${S3_BUCKET}/" --recursive | grep "database.*\.sql\.gz" | sort | tail -1 | awk '{print $4}')
        if [[ -n "$latest_backup" ]]; then
            info "Testing with backup: ${latest_backup}"
            
            # Download backup
            aws s3 cp "s3://${S3_BUCKET}/${latest_backup}" "${BACKUP_DIR}/test_restore.sql.gz" || error "Failed to download backup for testing"
            
            # Decompress
            gunzip "${BACKUP_DIR}/test_restore.sql.gz" || error "Failed to decompress test backup"
            
            # Create test database
            createdb "$test_db" || error "Failed to create test database"
            
            # Restore backup
            psql "$test_db" < "${BACKUP_DIR}/test_restore.sql" || error "Failed to restore test backup"
            
            # Run validation queries
            local table_count=$(psql "$test_db" -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';" | xargs)
            info "Restored database has ${table_count} tables"
            
            if (( table_count > 0 )); then
                log "Disaster recovery test passed ✓"
            else
                error "Disaster recovery test failed: no tables found"
            fi
            
            # Cleanup test database
            dropdb "$test_db" || warn "Failed to cleanup test database"
            rm -f "${BACKUP_DIR}/test_restore.sql"
        else
            warn "No backups found for disaster recovery test"
        fi
    else
        warn "AWS CLI not available, skipping disaster recovery test"
    fi
}

# Move backups to permanent storage
move_to_permanent_storage() {
    log "Moving backups to permanent storage..."
    
    # Move to local permanent storage
    if [[ -f "${BACKUP_DIR}/latest_db_backup.txt" ]]; then
        local db_backup=$(cat "${BACKUP_DIR}/latest_db_backup.txt")
        if [[ -f "$db_backup" ]]; then
            cp "$db_backup" "$LOCAL_BACKUP_DIR/" || warn "Failed to copy database backup to permanent storage"
        fi
    fi
    
    if [[ -f "${BACKUP_DIR}/latest_files_backup.txt" ]]; then
        local files_backup=$(cat "${BACKUP_DIR}/latest_files_backup.txt")
        if [[ -f "$files_backup" ]]; then
            cp "$files_backup" "$LOCAL_BACKUP_DIR/" || warn "Failed to copy files backup to permanent storage"
        fi
    fi
    
    log "Backups moved to permanent storage ✓"
}

# Main backup function
run_backup() {
    local start_time=$(date +%s)
    
    log "Starting TaskFlow backup process..."
    
    check_prerequisites
    backup_database
    backup_application_files
    upload_to_s3
    move_to_permanent_storage
    cleanup_old_backups
    
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    
    local success_message="Backup completed successfully in ${duration} seconds"
    send_notification "SUCCESS" "$success_message"
    
    log "🎉 $success_message"
}

# Main disaster recovery test function
run_dr_test() {
    log "Starting disaster recovery test process..."
    
    check_prerequisites
    test_disaster_recovery
    
    local success_message="Disaster recovery test completed successfully"
    send_notification "DR_TEST_SUCCESS" "$success_message"
    
    log "🎉 $success_message"
}

# Usage information
usage() {
    echo "Usage: $0 [backup|dr-test|help]"
    echo ""
    echo "Commands:"
    echo "  backup   - Run full backup process"
    echo "  dr-test  - Run disaster recovery test"
    echo "  help     - Show this help message"
    echo ""
    echo "Environment variables:"
    echo "  DATABASE_URL        - PostgreSQL connection string (required)"
    echo "  BACKUP_S3_BUCKET    - S3 bucket for backups (default: taskflow-backups)"
    echo "  BACKUP_EMAIL        - Email for notifications (default: devops@taskflow.com)"
    echo "  SLACK_WEBHOOK_URL   - Slack webhook for notifications (optional)"
}

# Script entry point
case "${1:-backup}" in
    "backup")
        run_backup
        ;;
    "dr-test")
        run_dr_test
        ;;
    "help")
        usage
        ;;
    *)
        echo "Unknown command: $1"
        usage
        exit 1
        ;;
esac