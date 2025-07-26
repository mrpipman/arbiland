#!/usr/bin/env python3
"""
Automated Analytics Report Generation
Runs after ETL pipeline to generate insights and update dashboards
"""

import os
import sys
import logging
import subprocess
import json
from datetime import datetime, timedelta
from pathlib import Path

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('/var/log/analytics_reports.log'),
        logging.StreamHandler(sys.stdout)
    ]
)

logger = logging.getLogger(__name__)

class AnalyticsReportGenerator:
    def __init__(self):
        self.script_dir = Path(__file__).parent
        self.notebook_path = self.script_dir / 'notebooks' / 'sports_betting_analytics.ipynb'
        self.output_dir = self.script_dir / 'reports'
        self.output_dir.mkdir(exist_ok=True)
        
    def execute_notebook(self):
        """Execute Jupyter notebook and save outputs"""
        try:
            logger.info("Executing analytics notebook...")
            
            # Create timestamped output filename
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            output_file = self.output_dir / f'analytics_report_{timestamp}.ipynb'
            
            # Execute notebook using nbconvert
            cmd = [
                'jupyter', 'nbconvert',
                '--to', 'notebook',
                '--execute',
                '--output', str(output_file),
                str(self.notebook_path)
            ]
            
            result = subprocess.run(cmd, capture_output=True, text=True, timeout=1800)  # 30 min timeout
            
            if result.returncode == 0:
                logger.info(f"Notebook executed successfully: {output_file}")
                return str(output_file)
            else:
                logger.error(f"Notebook execution failed: {result.stderr}")
                return None
                
        except subprocess.TimeoutExpired:
            logger.error("Notebook execution timed out")
            return None
        except Exception as e:
            logger.error(f"Error executing notebook: {e}")
            return None
    
    def generate_html_report(self, notebook_file):
        """Convert notebook to HTML for web viewing"""
        try:
            html_file = notebook_file.replace('.ipynb', '.html')
            
            cmd = [
                'jupyter', 'nbconvert',
                '--to', 'html',
                '--output', html_file,
                notebook_file
            ]
            
            result = subprocess.run(cmd, capture_output=True, text=True)
            
            if result.returncode == 0:
                logger.info(f"HTML report generated: {html_file}")
                return html_file
            else:
                logger.error(f"HTML generation failed: {result.stderr}")
                return None
                
        except Exception as e:
            logger.error(f"Error generating HTML: {e}")
            return None
    
    def generate_summary_json(self):
        """Generate JSON summary for API consumption"""
        try:
            from google.cloud import bigquery
            
            project_id = os.getenv('BIGQUERY_PROJECT_ID', 'your-project-id')
            dataset_id = os.getenv('BIGQUERY_DATASET_ID', 'sports_betting_analytics')
            
            client = bigquery.Client(project=project_id)
            
            # Query for summary statistics
            summary_query = f"""
            SELECT 
                COUNT(DISTINCT sport) as total_sports,
                COUNT(DISTINCT league) as total_leagues,
                SUM(total_bets) as total_bets,
                SUM(total_staked) as total_staked,
                SUM(total_profit_loss) as total_profit_loss,
                AVG(avg_roi) as overall_roi,
                AVG(avg_win_rate) as overall_win_rate,
                MAX(days_active) as max_days_active
            FROM `{project_id}.{dataset_id}.sport_roi_heatmap`
            """
            
            result = client.query(summary_query).to_dataframe()
            
            if len(result) > 0:
                summary = {
                    'generated_at': datetime.now().isoformat(),
                    'summary': {
                        'total_sports': int(result.iloc[0]['total_sports']),
                        'total_leagues': int(result.iloc[0]['total_leagues']),
                        'total_bets': int(result.iloc[0]['total_bets']),
                        'total_staked': float(result.iloc[0]['total_staked']),
                        'total_profit_loss': float(result.iloc[0]['total_profit_loss']),
                        'overall_roi': float(result.iloc[0]['overall_roi']),
                        'overall_win_rate': float(result.iloc[0]['overall_win_rate']),
                        'max_days_active': int(result.iloc[0]['max_days_active'])
                    }
                }
                
                # Get top performing sports
                top_sports_query = f"""
                SELECT sport, avg_roi, total_bets, total_staked
                FROM `{project_id}.{dataset_id}.sport_roi_heatmap`
                ORDER BY avg_roi DESC
                LIMIT 5
                """
                
                top_sports = client.query(top_sports_query).to_dataframe()
                summary['top_sports'] = top_sports.to_dict('records')
                
                # Save JSON
                json_file = self.output_dir / f'summary_{datetime.now().strftime("%Y%m%d")}.json'
                with open(json_file, 'w') as f:
                    json.dump(summary, f, indent=2, default=str)
                
                logger.info(f"Summary JSON generated: {json_file}")
                return str(json_file)
            
        except Exception as e:
            logger.error(f"Error generating summary JSON: {e}")
            return None
    
    def cleanup_old_reports(self, days_to_keep=30):
        """Remove reports older than specified days"""
        try:
            cutoff_date = datetime.now() - timedelta(days=days_to_keep)
            
            for file_path in self.output_dir.glob('*'):
                if file_path.is_file():
                    file_time = datetime.fromtimestamp(file_path.stat().st_mtime)
                    if file_time < cutoff_date:
                        file_path.unlink()
                        logger.info(f"Removed old report: {file_path}")
                        
        except Exception as e:
            logger.error(f"Error cleaning up old reports: {e}")
    
    def send_notification(self, success, report_file=None):
        """Send notification about report generation"""
        try:
            webhook_url = os.getenv('SLACK_WEBHOOK_URL')
            if not webhook_url:
                logger.info("No Slack webhook configured, skipping notification")
                return
            
            import requests
            
            if success:
                message = f"📊 Analytics report generated successfully: {report_file}"
                color = "good"
            else:
                message = "❌ Analytics report generation failed"
                color = "danger"
            
            payload = {
                "attachments": [{
                    "color": color,
                    "text": message,
                    "footer": "Sports Betting Analytics",
                    "ts": int(datetime.now().timestamp())
                }]
            }
            
            response = requests.post(webhook_url, json=payload, timeout=30)
            
            if response.status_code == 200:
                logger.info("Notification sent successfully")
            else:
                logger.warning(f"Failed to send notification: {response.status_code}")
                
        except Exception as e:
            logger.error(f"Error sending notification: {e}")
    
    def run(self):
        """Main execution method"""
        logger.info("Starting analytics report generation...")
        
        try:
            # Check if notebook exists
            if not self.notebook_path.exists():
                logger.error(f"Notebook not found: {self.notebook_path}")
                self.send_notification(False)
                return False
            
            # Execute notebook
            notebook_output = self.execute_notebook()
            if not notebook_output:
                logger.error("Failed to execute notebook")
                self.send_notification(False)
                return False
            
            # Generate HTML report
            html_output = self.generate_html_report(notebook_output)
            
            # Generate JSON summary
            json_output = self.generate_summary_json()
            
            # Cleanup old reports
            self.cleanup_old_reports()
            
            # Send success notification
            self.send_notification(True, notebook_output)
            
            logger.info("Analytics report generation completed successfully")
            return True
            
        except Exception as e:
            logger.error(f"Unexpected error in report generation: {e}")
            self.send_notification(False)
            return False

def main():
    """Main entry point"""
    generator = AnalyticsReportGenerator()
    success = generator.run()
    
    if success:
        print("✅ Analytics reports generated successfully")
        sys.exit(0)
    else:
        print("❌ Analytics report generation failed")
        sys.exit(1)

if __name__ == "__main__":
    main()