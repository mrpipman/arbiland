#!/bin/bash

# Setup Cron Job for ETL Pipeline
# This script configures the nightly ETL job

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ETL_SCRIPT="${SCRIPT_DIR}/etl.sh"
CRON_LOG="/var/log/etl_cron.log"

echo "Setting up ETL cron job..."

# Make ETL script executable
chmod +x "${ETL_SCRIPT}"

# Create log directory if it doesn't exist
sudo mkdir -p /var/log
sudo touch "${CRON_LOG}"
sudo chmod 666 "${CRON_LOG}"

# Create temporary cron file
TEMP_CRON=$(mktemp)

# Get existing crontab (if any)
crontab -l 2>/dev/null > "${TEMP_CRON}" || echo "# New crontab" > "${TEMP_CRON}"

# Remove any existing ETL job
grep -v "etl.sh" "${TEMP_CRON}" > "${TEMP_CRON}.tmp" || true
mv "${TEMP_CRON}.tmp" "${TEMP_CRON}"

# Add new ETL job (runs daily at 2 AM)
cat >> "${TEMP_CRON}" << EOC

# Sports Betting ETL Pipeline
# Runs daily at 2:00 AM
0 2 * * * ${ETL_SCRIPT} >> ${CRON_LOG} 2>&1

# Analytics Notebook Generation (runs at 3:00 AM after ETL)
0 3 * * * cd ${SCRIPT_DIR}/../analytics && python generate_reports.py >> ${CRON_LOG} 2>&1

EOC

# Install new crontab
crontab "${TEMP_CRON}"

# Clean up
rm "${TEMP_CRON}"

echo "✅ Cron job installed successfully!"
echo "ETL will run daily at 2:00 AM"
echo "View logs: tail -f ${CRON_LOG}"

# Display current crontab
echo ""
echo "Current crontab:"
crontab -l

# Test ETL script permissions
if [ -x "${ETL_SCRIPT}" ]; then
    echo "✅ ETL script is executable"
else
    echo "❌ ETL script is not executable"
    exit 1
fi

# Check environment variables
echo ""
echo "Required environment variables:"
echo "  DATABASE_URL: ${DATABASE_URL:-NOT_SET}"
echo "  BIGQUERY_PROJECT_ID: ${BIGQUERY_PROJECT_ID:-NOT_SET}"
echo "  BIGQUERY_DATASET_ID: ${BIGQUERY_DATASET_ID:-sports_betting_analytics}"

if [ -z "${DATABASE_URL:-}" ]; then
    echo "⚠️  WARNING: DATABASE_URL not set"
fi

if [ -z "${BIGQUERY_PROJECT_ID:-}" ]; then
    echo "⚠️  WARNING: BIGQUERY_PROJECT_ID not set"
fi

echo ""
echo "Setup completed! Check the log file for ETL execution status."
