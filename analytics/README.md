# Sports Betting Analytics

Comprehensive analytics system for sports betting performance analysis using BigQuery ETL pipeline and Jupyter notebooks.

## Overview

This analytics system provides:
- **ETL Pipeline**: Nightly extraction of bet results and surebet data to BigQuery
- **Interactive Notebooks**: Jupyter notebooks for ROI analysis and performance heatmaps  
- **Automated Reports**: Daily generation of analytics reports and summaries
- **Performance Monitoring**: Real-time insights into user and sport performance

## Architecture

```
PostgreSQL Database → ETL Pipeline → BigQuery → Analytics Notebooks → Reports
```

## Components

### 1. ETL Pipeline (`scripts/etl.sh`)

**Schedule**: Daily at 2:00 AM

**Data Sources**:
- `bet_results`: Individual bet performance data
- `surebets`: Arbitrage opportunity data  
- `user_performance`: Aggregated user statistics
- `sport_performance`: Performance metrics by sport/league

**Outputs**:
- BigQuery tables with 30-day rolling data
- Aggregated views for analysis
- Summary reports and logs

### 2. Analytics Notebook (`notebooks/sports_betting_analytics.ipynb`)

**Features**:
- ROI analysis by sport and league
- Interactive performance heatmaps
- User performance distributions
- Risk assessment and recommendations
- Custom analysis functions

**Visualizations**:
- Bar charts for ROI comparisons
- Heatmaps for sport-league performance
- Interactive Plotly charts for trends
- Scatter plots for correlation analysis

### 3. Automated Report Generation (`generate_reports.py`)

**Schedule**: Daily at 3:00 AM (after ETL)

**Outputs**:
- Executed Jupyter notebooks with latest data
- HTML reports for web viewing
- JSON summaries for API consumption
- Automated cleanup of old reports

## Setup Instructions

### 1. Prerequisites

```bash
# Install Python dependencies
pip install -r requirements.txt

# Install Google Cloud SDK
curl https://sdk.cloud.google.com | bash
exec -l $SHELL
gcloud init
```

### 2. BigQuery Configuration

```bash
# Set environment variables
export BIGQUERY_PROJECT_ID="your-project-id"
export BIGQUERY_DATASET_ID="sports_betting_analytics"
export DATABASE_URL="postgresql://user:pass@host:port/db"

# Create BigQuery dataset
bq mk --dataset ${BIGQUERY_PROJECT_ID}:${BIGQUERY_DATASET_ID}
```

### 3. Setup ETL Pipeline

```bash
# Make scripts executable
chmod +x scripts/etl.sh
chmod +x scripts/setup_cron.sh

# Install cron jobs
./scripts/setup_cron.sh
```

### 4. Jupyter Notebook Setup

```bash
# Start Jupyter Lab
cd analytics
jupyter lab

# Open notebooks/sports_betting_analytics.ipynb
# Update PROJECT_ID variable with your BigQuery project
```

## Usage

### Manual ETL Execution

```bash
# Run ETL pipeline manually
./scripts/etl.sh

# Check logs
tail -f logs/etl/etl_$(date +%Y%m%d_*)*.log
```

### Generate Reports

```bash
# Generate analytics reports
cd analytics
python generate_reports.py

# View generated reports
ls -la reports/
```

### View Analytics

```bash
# Start Jupyter Lab
jupyter lab

# Open and run notebooks/sports_betting_analytics.ipynb
```

## Key Metrics

### ROI Analysis
- Overall ROI by sport and league
- ROI trends over time
- Performance comparisons across bookmakers

### User Performance  
- Individual user ROI and win rates
- User distribution analysis
- Risk assessment for high-volume users

### Sport Performance
- Profitability by sport/league combinations
- Betting volume analysis
- Win rate correlations

### Risk Metrics
- High-risk sports identification
- User risk assessment
- Volume-based alerts

## Data Schema

### BigQuery Tables

**bet_results**
- Individual bet records with outcomes
- ROI calculations and performance metrics
- Sport/league/bookmaker breakdown

**surebets**  
- Arbitrage opportunity data
- Profit margins and stake requirements
- Bookmaker combinations used

**user_performance**
- Aggregated user statistics
- Overall ROI and win rates
- Betting patterns and preferences

**sport_performance**
- Daily performance by sport/league
- Volume and profitability metrics
- Trend analysis data

### Views

**daily_roi_summary**
- Daily aggregated performance
- Sport-specific ROI trends
- Volume and profitability tracking

**sport_roi_heatmap**
- Sport-league performance matrix
- Statistical significance filtering
- Risk-adjusted returns

## Monitoring

### ETL Monitoring
- Execution logs in `/var/log/etl_cron.log`
- Row count validation
- Data quality checks
- Error notifications via Slack

### Analytics Monitoring
- Report generation logs
- Notebook execution status
- Performance metrics tracking
- Automated cleanup processes

## API Integration

### Summary Endpoints

The analytics system generates JSON summaries that can be consumed by the main application:

```json
{
  "generated_at": "2025-01-24T10:00:00Z",
  "summary": {
    "total_sports": 15,
    "total_leagues": 45,
    "total_bets": 12500,
    "total_staked": 125000.00,
    "total_profit_loss": 8500.00,
    "overall_roi": 6.8,
    "overall_win_rate": 54.2
  },
  "top_sports": [...]
}
```

## Troubleshooting

### Common Issues

**ETL Pipeline Fails**
- Check DATABASE_URL connection
- Verify BigQuery credentials
- Review ETL logs for SQL errors

**Notebook Execution Errors**
- Ensure all Python dependencies installed
- Check BigQuery project configuration
- Verify data availability in tables

**Report Generation Issues**
- Check Jupyter installation
- Verify file permissions
- Review analytics logs

### Log Locations

- ETL logs: `logs/etl/`
- Analytics logs: `/var/log/analytics_reports.log`
- Cron logs: `/var/log/etl_cron.log`

## Contributing

1. Test ETL pipeline with sample data
2. Validate notebook execution
3. Review generated reports for accuracy
4. Update documentation for new features

## Security

- BigQuery access via service account
- Database credentials in environment variables
- Log file permission management
- Automatic cleanup of sensitive data