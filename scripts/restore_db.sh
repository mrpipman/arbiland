#!/bin/bash

# ArbiBoard Database Disaster Recovery Script
# Restores PostgreSQL database from S3 backup and validates connection

set -euo pipefail

# Configuration
BACKUP_BUCKET=${BACKUP_BUCKET:-"arbiboard-backups"}
AWS_REGION=${AWS_REGION:-"us-east-1"}
BACKUP_PREFIX=${BACKUP_PREFIX:-"postgres"}
RESTORATION_DIR=${RESTORATION_DIR:-"/tmp/db_restore"}
SLACK_WEBHOOK_URL=${SLACK_WEBHOOK_URL:-""}

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
NC='\033[0m'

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
    echo -e "${PURPLE}[$(date '+%Y-%m-%d %H:%M:%S')] RESTORE:${NC} $1"
}

# Notification function
send_notification() {
    local message="$1"
    local status="${2:-info}"
    local emoji="🔄"
    
    case $status in
        "success") emoji="✅" ;;
        "error") emoji="❌" ;;
        "warning") emoji="⚠️" ;;
    esac
    
    if [ -n "$SLACK_WEBHOOK_URL" ]; then
        curl -X POST "$SLACK_WEBHOOK_URL" \
            -H 'Content-Type: application/json' \
            -d "{
                \"text\": \"$emoji ArbiBoard DB Restore\",
                \"attachments\": [{
                    \"color\": \"$([ "$status" = "error" ] && echo "danger" || echo "good")\",
                    \"fields\": [{
                        \"title\": \"Status\",
                        \"value\": \"$message\",
                        \"short\": false
                    }, {
                        \"title\": \"Timestamp\",
                        \"value\": \"$(date -Iseconds)\",
                        \"short\": true
                    }]
                }]
            }" > /dev/null 2>&1 || warning "Failed to send Slack notification"
    fi
}

# Display usage information
show_usage() {
    cat << EOF
Usage: $0 [OPTIONS] [BACKUP_FILE]

ArbiBoard Database Disaster Recovery Script

OPTIONS:
    -d, --date DATE         Restore from specific date (YYYY-MM-DD)
    -l, --list              List available backups
    -t, --test-only         Test restore without applying changes
    -f, --force             Force restore without confirmation
    -h, --help              Show this help message

EXAMPLES:
    $0                      # Restore latest backup
    $0 -d 2024-01-15        # Restore from specific date
    $0 -l                   # List available backups
    $0 backup_file.sql      # Restore specific backup file
    $0 -t latest.sql        # Test restore process

EOF
}

# Parse command line arguments
parse_arguments() {
    while [[ $# -gt 0 ]]; do
        case $1 in
            -d|--date)
                RESTORE_DATE="$2"
                shift 2
                ;;
            -l|--list)
                LIST_BACKUPS=true
                shift
                ;;
            -t|--test-only)
                TEST_ONLY=true
                shift
                ;;
            -f|--force)
                FORCE_RESTORE=true
                shift
                ;;
            -h|--help)
                show_usage
                exit 0
                ;;
            -*)
                error "Unknown option: $1"
                show_usage
                exit 1
                ;;
            *)
                BACKUP_FILE="$1"
                shift
                ;;
        esac
    done
}

# Check prerequisites
check_prerequisites() {
    info "🔍 Checking prerequisites..."
    
    # Check required tools
    local required_tools=("aws" "psql" "pg_restore" "curl")
    
    for tool in "${required_tools[@]}"; do
        if ! command -v "$tool" &> /dev/null; then
            error "$tool is not installed or not in PATH"
            exit 1
        fi
    done
    
    # Check environment variables
    if [ -z "${DATABASE_URL:-}" ]; then
        error "DATABASE_URL environment variable is required"
        exit 1
    fi
    
    # Check AWS credentials
    if ! aws sts get-caller-identity &> /dev/null; then
        error "AWS credentials not configured properly"
        exit 1
    fi
    
    # Create restoration directory
    mkdir -p "$RESTORATION_DIR"
    
    success "✅ Prerequisites check passed"
}

# List available backups
list_backups() {
    info "📋 Listing available backups from S3..."
    
    log "Bucket: s3://$BACKUP_BUCKET/$BACKUP_PREFIX/"
    
    aws s3 ls "s3://$BACKUP_BUCKET/$BACKUP_PREFIX/" --recursive \
        --human-readable --summarize | grep -E "\.(sql|dump)$" | \
        sort -k1,2 -r | head -20
    
    echo
    log "Showing latest 20 backups. Use specific date or filename to restore."
}

# Download backup from S3
download_backup() {
    local backup_key="$1"
    local local_file="$RESTORATION_DIR/$(basename "$backup_key")"
    
    info "📥 Downloading backup from S3..."
    log "Source: s3://$BACKUP_BUCKET/$backup_key"
    log "Target: $local_file"
    
    # Download with progress
    aws s3 cp "s3://$BACKUP_BUCKET/$backup_key" "$local_file" \
        --region "$AWS_REGION" || {
        error "Failed to download backup from S3"
        exit 1
    }
    
    # Verify download
    if [ ! -f "$local_file" ]; then
        error "Downloaded backup file not found"
        exit 1
    fi
    
    local file_size=$(du -h "$local_file" | cut -f1)
    success "✅ Backup downloaded successfully ($file_size)"
    
    echo "$local_file"
}

# Find backup to restore
find_backup() {
    local backup_file=""
    
    if [ -n "${BACKUP_FILE:-}" ]; then
        # Specific backup file provided
        if [[ "$BACKUP_FILE" == s3://* ]]; then
            # S3 URL provided
            local s3_key="${BACKUP_FILE#s3://$BACKUP_BUCKET/}"
            backup_file=$(download_backup "$s3_key")
        elif [[ "$BACKUP_FILE" == /* ]]; then
            # Absolute path provided
            backup_file="$BACKUP_FILE"
        else
            # Relative path or S3 key
            if [ -f "$BACKUP_FILE" ]; then
                backup_file="$BACKUP_FILE"
            else
                # Try to download from S3
                backup_file=$(download_backup "$BACKUP_PREFIX/$BACKUP_FILE")
            fi
        fi
    elif [ -n "${RESTORE_DATE:-}" ]; then
        # Find backup by date
        local date_pattern="$RESTORE_DATE"
        local s3_key=$(aws s3 ls "s3://$BACKUP_BUCKET/$BACKUP_PREFIX/" --recursive | \
            grep "$date_pattern" | tail -1 | awk '{print $4}')
        
        if [ -z "$s3_key" ]; then
            error "No backup found for date: $RESTORE_DATE"
            exit 1
        fi
        
        backup_file=$(download_backup "$s3_key")
    else
        # Find latest backup
        local s3_key=$(aws s3 ls "s3://$BACKUP_BUCKET/$BACKUP_PREFIX/" --recursive | \
            grep -E "\.(sql|dump)$" | sort -k1,2 -r | head -1 | awk '{print $4}')
        
        if [ -z "$s3_key" ]; then
            error "No backups found in S3"
            exit 1
        fi
        
        backup_file=$(download_backup "$s3_key")
    fi
    
    if [ ! -f "$backup_file" ]; then
        error "Backup file not found: $backup_file"
        exit 1
    fi
    
    echo "$backup_file"
}

# Test database connection
test_connection() {
    local db_url="$1"
    
    log "Testing database connection..."
    
    if psql "$db_url" -c "SELECT 1;" &> /dev/null; then
        success "✅ Database connection successful"
        return 0
    else
        error "❌ Database connection failed"
        return 1
    fi
}

# Create database backup before restore
create_pre_restore_backup() {
    if [ "${TEST_ONLY:-false}" = "true" ]; then
        log "Skipping pre-restore backup (test mode)"
        return 0
    fi
    
    info "💾 Creating pre-restore backup..."
    
    local backup_file="$RESTORATION_DIR/pre_restore_$(date +%Y%m%d_%H%M%S).sql"
    
    pg_dump "$DATABASE_URL" > "$backup_file" || {
        error "Failed to create pre-restore backup"
        exit 1
    }
    
    # Upload to S3
    aws s3 cp "$backup_file" "s3://$BACKUP_BUCKET/$BACKUP_PREFIX/pre_restore/" || {
        warning "Failed to upload pre-restore backup to S3"
    }
    
    success "✅ Pre-restore backup created: $backup_file"
}

# Restore database
restore_database() {
    local backup_file="$1"
    
    info "🔄 Starting database restoration..."
    log "Backup file: $backup_file"
    
    if [ "${TEST_ONLY:-false}" = "true" ]; then
        log "TEST MODE: Would restore from $backup_file"
        return 0
    fi
    
    # Determine restoration method based on file extension
    local file_extension="${backup_file##*.}"
    
    case "$file_extension" in
        "sql")
            log "Using psql for SQL restore..."
            psql "$DATABASE_URL" < "$backup_file" || {
                error "SQL restore failed"
                return 1
            }
            ;;
        "dump")
            log "Using pg_restore for binary dump restore..."
            pg_restore -d "$DATABASE_URL" "$backup_file" || {
                error "Binary dump restore failed"
                return 1
            }
            ;;
        *)
            warning "Unknown file extension: $file_extension, attempting SQL restore..."
            psql "$DATABASE_URL" < "$backup_file" || {
                error "Restore failed"
                return 1
            }
            ;;
    esac
    
    success "✅ Database restoration completed"
}

# Validate restored database
validate_restoration() {
    info "🔍 Validating restored database..."
    
    # Test basic connectivity
    if ! test_connection "$DATABASE_URL"; then
        error "Database connection failed after restore"
        return 1
    fi
    
    # Check critical tables exist
    local critical_tables=("users" "audit_logs" "surebets" "notifications")
    
    for table in "${critical_tables[@]}"; do
        local table_exists=$(psql "$DATABASE_URL" -t -c "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = '$table');" | xargs)
        
        if [ "$table_exists" = "t" ]; then
            log "✓ Table '$table' exists"
        else
            warning "⚠ Table '$table' missing"
        fi
    done
    
    # Check data integrity
    local user_count=$(psql "$DATABASE_URL" -t -c "SELECT COUNT(*) FROM users;" 2>/dev/null | xargs || echo "0")
    log "User records: $user_count"
    
    local audit_count=$(psql "$DATABASE_URL" -t -c "SELECT COUNT(*) FROM audit_logs;" 2>/dev/null | xargs || echo "0")
    log "Audit log records: $audit_count"
    
    # Test application-level connectivity
    if [ "${TEST_ONLY:-false}" != "true" ]; then
        log "Testing application connectivity..."
        if npm run db:check &> /dev/null; then
            success "✅ Application database connection verified"
        else
            warning "⚠ Application database connection may have issues"
        fi
    fi
    
    success "✅ Database validation completed"
}

# Cleanup temporary files
cleanup() {
    if [ -d "$RESTORATION_DIR" ]; then
        log "🧹 Cleaning up temporary files..."
        find "$RESTORATION_DIR" -name "*.sql" -o -name "*.dump" -mtime +1 -delete 2>/dev/null || true
    fi
}

# Main restore function
main() {
    local start_time=$(date +%s)
    
    info "🔄 Starting ArbiBoard database restoration"
    send_notification "Database restoration started" "info"
    
    # Set up cleanup trap
    trap cleanup EXIT
    
    # Handle list backups option
    if [ "${LIST_BACKUPS:-false}" = "true" ]; then
        list_backups
        exit 0
    fi
    
    check_prerequisites
    
    local backup_file
    backup_file=$(find_backup)
    
    # Confirmation prompt
    if [ "${FORCE_RESTORE:-false}" != "true" ] && [ "${TEST_ONLY:-false}" != "true" ]; then
        echo
        warning "⚠️  DANGER: This will replace the current database with the backup!"
        echo "Backup file: $backup_file"
        echo "Target database: ${DATABASE_URL%@*}@[REDACTED]"
        echo
        read -p "Are you sure you want to proceed? (yes/NO): " -r
        
        if [[ ! $REPLY == "yes" ]]; then
            log "Restoration cancelled by user"
            exit 0
        fi
    fi
    
    create_pre_restore_backup
    restore_database "$backup_file"
    validate_restoration
    
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    
    success "🎉 Database restoration completed successfully in ${duration}s"
    send_notification "Database restoration completed successfully in ${duration}s" "success"
    
    # Summary
    cat << EOF

🔄 ArbiBoard Database Restoration Complete
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Backup Source:   $(basename "$backup_file")
Restoration Time: $(date -Iseconds)
Duration:        ${duration}s
Status:          ✅ SUCCESS

Next Steps:
  1. Verify application functionality
  2. Run any necessary post-restore scripts
  3. Monitor system health

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EOF
}

# Initialize variables
LIST_BACKUPS=false
TEST_ONLY=false
FORCE_RESTORE=false
RESTORE_DATE=""
BACKUP_FILE=""

# Parse arguments and run
parse_arguments "$@"

# Run main function
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main
fi