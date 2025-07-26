#!/bin/bash

# ArbiBoard ETL Pipeline - Daily Data Extraction, Transformation, and Loading
# Extracts betting data and loads into BigQuery for analytics

set -e  # Exit on any error

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
LOG_FILE="/tmp/arbiboard_etl_$(date +%Y%m%d_%H%M%S).log"

# BigQuery Configuration
BQ_PROJECT_ID="${BQ_PROJECT_ID:-arbiboard-analytics}"
BQ_DATASET="${BQ_DATASET:-betting_analytics}"
BQ_LOCATION="${BQ_LOCATION:-US}"

# Date configuration (yesterday's data)
EXTRACT_DATE=$(date -d "yesterday" +%Y-%m-%d)
EXTRACT_TIMESTAMP=$(date -d "yesterday 00:00:00" +%s)

echo "Starting ArbiBoard ETL Pipeline for date: $EXTRACT_DATE" | tee -a "$LOG_FILE"

# Function to log with timestamp
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# Function to check required dependencies
check_dependencies() {
    log "Checking dependencies..."
    
    # Check if bq CLI is installed
    if ! command -v bq &> /dev/null; then
        log "ERROR: Google Cloud SDK (bq) is not installed"
        echo "Please install: https://cloud.google.com/sdk/docs/install"
        exit 1
    fi
    
    # Check if psql is available
    if ! command -v psql &> /dev/null; then
        log "ERROR: PostgreSQL client (psql) is not installed"
        exit 1
    fi
    
    # Check database connection
    if ! psql "$DATABASE_URL" -c "SELECT 1;" &> /dev/null; then
        log "ERROR: Cannot connect to database"
        exit 1
    fi
    
    log "Dependencies check passed"
}

# Function to create BigQuery dataset and tables if they don't exist
setup_bigquery() {
    log "Setting up BigQuery dataset and tables..."
    
    # Create dataset if it doesn't exist
    bq mk --location="$BQ_LOCATION" --dataset "$BQ_PROJECT_ID:$BQ_DATASET" 2>/dev/null || true
    
    # Create bet_results table
    bq mk --table \
        "$BQ_PROJECT_ID:$BQ_DATASET.bet_results" \
        bet_id:STRING,user_id:STRING,bookmaker:STRING,event_id:STRING,market:STRING,selection:STRING,odds:FLOAT,stake:FLOAT,potential_return:FLOAT,result:STRING,profit:FLOAT,placed_at:TIMESTAMP,settled_at:TIMESTAMP,sport:STRING,country:STRING \
        2>/dev/null || true
    
    # Create sure_bets table
    bq mk --table \
        "$BQ_PROJECT_ID:$BQ_DATASET.sure_bets" \
        opportunity_id:STRING,sport:STRING,event_name:STRING,market:STRING,roi:FLOAT,total_stake:FLOAT,expected_profit:FLOAT,bookmaker_count:INTEGER,created_at:TIMESTAMP,expires_at:TIMESTAMP,region:STRING,status:STRING \
        2>/dev/null || true
    
    # Create user_stats table
    bq mk --table \
        "$BQ_PROJECT_ID:$BQ_DATASET.user_stats" \
        user_id:STRING,date:DATE,total_bets:INTEGER,total_stake:FLOAT,total_profit:FLOAT,roi:FLOAT,active_bookmakers:INTEGER,opportunities_found:INTEGER,plan:STRING,country:STRING \
        2>/dev/null || true
    
    # Create bookmaker_performance table
    bq mk --table \
        "$BQ_PROJECT_ID:$BQ_DATASET.bookmaker_performance" \
        bookmaker:STRING,date:DATE,total_opportunities:INTEGER,avg_odds:FLOAT,uptime:FLOAT,response_time:FLOAT,region:STRING,status:STRING \
        2>/dev/null || true
    
    log "BigQuery setup completed"
}

# Function to extract bet results from PostgreSQL
extract_bet_results() {
    log "Extracting bet results for $EXTRACT_DATE..."
    
    local output_file="/tmp/bet_results_$EXTRACT_DATE.json"
    
    psql "$DATABASE_URL" -t -A -F',' --quiet -c "
        SELECT json_agg(row_to_json(bet_results))
        FROM (
            SELECT 
                b.id as bet_id,
                b.user_id,
                bm.name as bookmaker,
                b.event_id,
                b.market,
                b.selection,
                b.odds,
                b.stake,
                b.potential_return,
                COALESCE(b.result, 'pending') as result,
                COALESCE(b.profit, 0) as profit,
                b.placed_at,
                b.settled_at,
                s.name as sport,
                bm.country
            FROM bets b
            LEFT JOIN bookmakers bm ON b.bookmaker_id = bm.id
            LEFT JOIN events e ON b.event_id = e.id
            LEFT JOIN sports s ON e.sport_id = s.id
            WHERE DATE(b.placed_at) = '$EXTRACT_DATE'
            ORDER BY b.placed_at DESC
        ) bet_results;
    " > "$output_file"
    
    if [ -s "$output_file" ] && [ "$(cat "$output_file")" != "null" ]; then
        log "Extracted $(jq length "$output_file" 2>/dev/null || echo "unknown") bet results"
        echo "$output_file"
    else
        log "No bet results found for $EXTRACT_DATE"
        echo ""
    fi
}

# Function to extract sure bet opportunities
extract_sure_bets() {
    log "Extracting sure bet opportunities for $EXTRACT_DATE..."
    
    local output_file="/tmp/sure_bets_$EXTRACT_DATE.json"
    
    psql "$DATABASE_URL" -t -A -F',' --quiet -c "
        SELECT json_agg(row_to_json(opportunities))
        FROM (
            SELECT 
                o.id as opportunity_id,
                s.name as sport,
                o.event_name,
                o.market,
                o.roi,
                o.total_stake,
                o.expected_profit,
                array_length(o.bookmakers, 1) as bookmaker_count,
                o.created_at,
                o.expires_at,
                COALESCE(o.region, 'GLOBAL') as region,
                COALESCE(o.status, 'active') as status
            FROM opportunities o
            LEFT JOIN events e ON o.event_id = e.id
            LEFT JOIN sports s ON e.sport_id = s.id
            WHERE DATE(o.created_at) = '$EXTRACT_DATE'
            ORDER BY o.created_at DESC
        ) opportunities;
    " > "$output_file"
    
    if [ -s "$output_file" ] && [ "$(cat "$output_file")" != "null" ]; then
        log "Extracted $(jq length "$output_file" 2>/dev/null || echo "unknown") sure bet opportunities"
        echo "$output_file"
    else
        log "No sure bet opportunities found for $EXTRACT_DATE"
        echo ""
    fi
}

# Function to extract user statistics
extract_user_stats() {
    log "Extracting user statistics for $EXTRACT_DATE..."
    
    local output_file="/tmp/user_stats_$EXTRACT_DATE.json"
    
    psql "$DATABASE_URL" -t -A -F',' --quiet -c "
        SELECT json_agg(row_to_json(user_stats))
        FROM (
            SELECT 
                u.id as user_id,
                '$EXTRACT_DATE'::date as date,
                COALESCE(bet_counts.total_bets, 0) as total_bets,
                COALESCE(bet_counts.total_stake, 0) as total_stake,
                COALESCE(bet_counts.total_profit, 0) as total_profit,
                CASE 
                    WHEN COALESCE(bet_counts.total_stake, 0) > 0 
                    THEN (COALESCE(bet_counts.total_profit, 0) / bet_counts.total_stake) * 100
                    ELSE 0 
                END as roi,
                COALESCE(bookmaker_counts.active_bookmakers, 0) as active_bookmakers,
                COALESCE(opp_counts.opportunities_found, 0) as opportunities_found,
                COALESCE(u.plan, 'free') as plan,
                COALESCE(u.country, 'unknown') as country
            FROM users u
            LEFT JOIN (
                SELECT 
                    user_id,
                    COUNT(*) as total_bets,
                    SUM(stake) as total_stake,
                    SUM(COALESCE(profit, 0)) as total_profit
                FROM bets 
                WHERE DATE(placed_at) = '$EXTRACT_DATE'
                GROUP BY user_id
            ) bet_counts ON u.id = bet_counts.user_id
            LEFT JOIN (
                SELECT 
                    user_id,
                    COUNT(DISTINCT bookmaker_id) as active_bookmakers
                FROM bets 
                WHERE DATE(placed_at) = '$EXTRACT_DATE'
                GROUP BY user_id
            ) bookmaker_counts ON u.id = bookmaker_counts.user_id
            LEFT JOIN (
                SELECT 
                    user_id,
                    COUNT(*) as opportunities_found
                FROM user_opportunities uo
                JOIN opportunities o ON uo.opportunity_id = o.id
                WHERE DATE(o.created_at) = '$EXTRACT_DATE'
                GROUP BY user_id
            ) opp_counts ON u.id = opp_counts.user_id
            WHERE u.created_at <= '$EXTRACT_DATE'::date + interval '1 day'
            ORDER BY u.created_at DESC
        ) user_stats;
    " > "$output_file"
    
    if [ -s "$output_file" ] && [ "$(cat "$output_file")" != "null" ]; then
        log "Extracted $(jq length "$output_file" 2>/dev/null || echo "unknown") user statistics"
        echo "$output_file"
    else
        log "No user statistics found for $EXTRACT_DATE"
        echo ""
    fi
}

# Function to extract bookmaker performance data
extract_bookmaker_performance() {
    log "Extracting bookmaker performance for $EXTRACT_DATE..."
    
    local output_file="/tmp/bookmaker_performance_$EXTRACT_DATE.json"
    
    psql "$DATABASE_URL" -t -A -F',' --quiet -c "
        SELECT json_agg(row_to_json(bookmaker_perf))
        FROM (
            SELECT 
                bm.name as bookmaker,
                '$EXTRACT_DATE'::date as date,
                COALESCE(opp_stats.total_opportunities, 0) as total_opportunities,
                COALESCE(odds_stats.avg_odds, 0) as avg_odds,
                COALESCE(bm.uptime, 0) as uptime,
                COALESCE(bm.avg_response_time, 0) as response_time,
                COALESCE(bm.region, 'GLOBAL') as region,
                COALESCE(bm.status, 'unknown') as status
            FROM bookmakers bm
            LEFT JOIN (
                SELECT 
                    bookmaker_id,
                    COUNT(*) as total_opportunities
                FROM (
                    SELECT DISTINCT 
                        jsonb_array_elements(o.bookmakers)->>'bookmakerId' as bookmaker_id
                    FROM opportunities o
                    WHERE DATE(o.created_at) = '$EXTRACT_DATE'
                ) bookmaker_opps
                GROUP BY bookmaker_id
            ) opp_stats ON bm.id = opp_stats.bookmaker_id
            LEFT JOIN (
                SELECT 
                    bookmaker_id,
                    AVG(odds) as avg_odds
                FROM odds
                WHERE DATE(last_update) = '$EXTRACT_DATE'
                GROUP BY bookmaker_id
            ) odds_stats ON bm.id = odds_stats.bookmaker_id
            ORDER BY bm.name
        ) bookmaker_perf;
    " > "$output_file"
    
    if [ -s "$output_file" ] && [ "$(cat "$output_file")" != "null" ]; then
        log "Extracted $(jq length "$output_file" 2>/dev/null || echo "unknown") bookmaker performance records"
        echo "$output_file"
    else
        log "No bookmaker performance data found for $EXTRACT_DATE"
        echo ""
    fi
}

# Function to load data into BigQuery
load_to_bigquery() {
    local table_name="$1"
    local data_file="$2"
    
    if [ -z "$data_file" ] || [ ! -s "$data_file" ]; then
        log "No data to load for table $table_name"
        return 0
    fi
    
    log "Loading data into BigQuery table: $table_name"
    
    # Transform JSON array to newline-delimited JSON
    local ndjson_file="/tmp/${table_name}_ndjson_$EXTRACT_DATE.json"
    jq -c '.[]' "$data_file" > "$ndjson_file"
    
    if [ ! -s "$ndjson_file" ]; then
        log "No valid data to load for table $table_name"
        return 0
    fi
    
    # Load data using bq load command
    if bq load \
        --source_format=NEWLINE_DELIMITED_JSON \
        --autodetect \
        --replace=false \
        "$BQ_PROJECT_ID:$BQ_DATASET.$table_name" \
        "$ndjson_file"; then
        
        local record_count=$(wc -l < "$ndjson_file")
        log "Successfully loaded $record_count records into $table_name"
    else
        log "ERROR: Failed to load data into $table_name"
        return 1
    fi
    
    # Clean up temporary file
    rm -f "$ndjson_file"
}

# Function to generate summary report
generate_summary() {
    log "Generating ETL summary report..."
    
    local summary_file="/tmp/etl_summary_$EXTRACT_DATE.json"
    
    cat > "$summary_file" << EOF
{
    "etl_date": "$EXTRACT_DATE",
    "execution_time": "$(date '+%Y-%m-%d %H:%M:%S')",
    "tables_processed": [
        "bet_results",
        "sure_bets", 
        "user_stats",
        "bookmaker_performance"
    ],
    "bigquery_project": "$BQ_PROJECT_ID",
    "bigquery_dataset": "$BQ_DATASET",
    "log_file": "$LOG_FILE",
    "status": "completed"
}
EOF
    
    log "ETL Summary:"
    cat "$summary_file" | jq .
    
    # Store summary in BigQuery
    bq load \
        --source_format=NEWLINE_DELIMITED_JSON \
        --autodetect \
        "$BQ_PROJECT_ID:$BQ_DATASET.etl_runs" \
        "$summary_file" 2>/dev/null || log "Note: Could not store ETL summary"
}

# Function to cleanup temporary files
cleanup() {
    log "Cleaning up temporary files..."
    rm -f /tmp/*_$EXTRACT_DATE.json
    rm -f /tmp/*_ndjson_$EXTRACT_DATE.json
}

# Main execution
main() {
    log "=== ArbiBoard ETL Pipeline Started ==="
    
    # Check dependencies
    check_dependencies
    
    # Setup BigQuery
    setup_bigquery
    
    # Extract data
    bet_results_file=$(extract_bet_results)
    sure_bets_file=$(extract_sure_bets)
    user_stats_file=$(extract_user_stats)
    bookmaker_perf_file=$(extract_bookmaker_performance)
    
    # Load data into BigQuery
    load_to_bigquery "bet_results" "$bet_results_file"
    load_to_bigquery "sure_bets" "$sure_bets_file"
    load_to_bigquery "user_stats" "$user_stats_file"
    load_to_bigquery "bookmaker_performance" "$bookmaker_perf_file"
    
    # Generate summary
    generate_summary
    
    # Cleanup
    cleanup
    
    log "=== ArbiBoard ETL Pipeline Completed Successfully ==="
}

# Error handling
trap 'log "ETL Pipeline failed at line $LINENO"; cleanup; exit 1' ERR

# Execute main function
main "$@"