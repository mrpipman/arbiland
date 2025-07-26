#!/usr/bin/env python3
"""
TaskFlow Monthly Analytics Report Generator
Automated report generation using Python, Matplotlib, and Pandas
"""

import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.dates as mdates
import seaborn as sns
import numpy as np
import psycopg2
import plotly.graph_objects as go
import plotly.express as px
from plotly.subplots import make_subplots
import os
from datetime import datetime, timedelta
import warnings
warnings.filterwarnings('ignore')

# Set style for publication-ready plots
plt.style.use('seaborn-v0_8')
sns.set_palette("husl")

class TaskFlowAnalytics:
    def __init__(self):
        self.db_url = os.getenv('DATABASE_URL', 'postgresql://localhost:5432/taskflow')
        self.output_dir = 'analytics/reports'
        os.makedirs(self.output_dir, exist_ok=True)
        
    def connect_database(self):
        """Connect to PostgreSQL database"""
        try:
            self.conn = psycopg2.connect(self.db_url)
            print("✓ Database connection established")
        except Exception as e:
            print(f"✗ Database connection failed: {e}")
            return False
        return True
    
    def fetch_bet_results(self, start_date, end_date):
        """Fetch betting results data"""
        query = """
        SELECT 
            created_at,
            user_id,
            bookmaker,
            sport,
            stake,
            odds,
            profit,
            outcome,
            bet_type,
            kelly_fraction,
            confidence
        FROM bet_results
        WHERE created_at BETWEEN %s AND %s
        ORDER BY created_at
        """
        return pd.read_sql(query, self.conn, params=[start_date, end_date])
    
    def fetch_surebet_data(self, start_date, end_date):
        """Fetch SureBet arbitrage data"""
        query = """
        SELECT 
            created_at,
            sport,
            profit_margin,
            total_stake,
            status,
            expires_at,
            legs
        FROM sure_bets
        WHERE created_at BETWEEN %s AND %s
        ORDER BY created_at
        """
        return pd.read_sql(query, self.conn, params=[start_date, end_date])
    
    def fetch_user_engagement(self, start_date, end_date):
        """Fetch user engagement metrics"""
        query = """
        SELECT 
            DATE(created_at) as date,
            COUNT(DISTINCT user_id) as daily_active_users,
            COUNT(*) as total_sessions,
            AVG(session_duration) as avg_session_duration
        FROM user_sessions
        WHERE created_at BETWEEN %s AND %s
        GROUP BY DATE(created_at)
        ORDER BY date
        """
        return pd.read_sql(query, self.conn, params=[start_date, end_date])
    
    def generate_performance_summary(self, bet_data):
        """Generate key performance metrics"""
        metrics = {
            'total_bets': len(bet_data),
            'total_wagered': bet_data['stake'].sum(),
            'total_profit': bet_data['profit'].sum(),
            'avg_roi': (bet_data['profit'] / bet_data['stake']).mean() * 100,
            'win_rate': (bet_data['outcome'] == 'win').mean() * 100,
            'avg_odds': bet_data['odds'].mean(),
            'kelly_avg': bet_data['kelly_fraction'].mean(),
            'confidence_avg': bet_data['confidence'].mean()
        }
        return metrics
    
    def plot_daily_roi_trend(self, bet_data):
        """Create daily ROI trend visualization"""
        bet_data['date'] = pd.to_datetime(bet_data['created_at']).dt.date
        daily_roi = bet_data.groupby('date').apply(
            lambda x: (x['profit'].sum() / x['stake'].sum()) * 100
        ).reset_index(name='roi')
        
        fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(12, 10))
        
        # ROI Trend
        ax1.plot(daily_roi['date'], daily_roi['roi'], 
                marker='o', linewidth=2, markersize=6)
        ax1.axhline(y=0, color='red', linestyle='--', alpha=0.7)
        ax1.set_title('Daily ROI Performance', fontsize=16, fontweight='bold')
        ax1.set_ylabel('ROI (%)', fontsize=12)
        ax1.grid(True, alpha=0.3)
        
        # Cumulative ROI
        daily_roi['cumulative_roi'] = daily_roi['roi'].cumsum()
        ax2.plot(daily_roi['date'], daily_roi['cumulative_roi'], 
                color='green', linewidth=3)
        ax2.fill_between(daily_roi['date'], 0, daily_roi['cumulative_roi'], 
                        alpha=0.3, color='green')
        ax2.set_title('Cumulative ROI Performance', fontsize=16, fontweight='bold')
        ax2.set_ylabel('Cumulative ROI (%)', fontsize=12)
        ax2.set_xlabel('Date', fontsize=12)
        ax2.grid(True, alpha=0.3)
        
        plt.tight_layout()
        plt.savefig(f'{self.output_dir}/daily_roi_trend.png', dpi=300, bbox_inches='tight')
        plt.close()
        
    def plot_sport_performance(self, bet_data):
        """Create sport-wise performance analysis"""
        sport_metrics = bet_data.groupby('sport').agg({
            'profit': 'sum',
            'stake': 'sum',
            'outcome': lambda x: (x == 'win').mean() * 100
        }).reset_index()
        sport_metrics['roi'] = (sport_metrics['profit'] / sport_metrics['stake']) * 100
        
        fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(16, 12))
        
        # ROI by Sport
        bars1 = ax1.bar(sport_metrics['sport'], sport_metrics['roi'], 
                       color=plt.cm.viridis(np.linspace(0, 1, len(sport_metrics))))
        ax1.set_title('ROI by Sport', fontsize=14, fontweight='bold')
        ax1.set_ylabel('ROI (%)')
        ax1.tick_params(axis='x', rotation=45)
        
        # Win Rate by Sport  
        bars2 = ax2.bar(sport_metrics['sport'], sport_metrics['outcome'],
                       color=plt.cm.plasma(np.linspace(0, 1, len(sport_metrics))))
        ax2.set_title('Win Rate by Sport', fontsize=14, fontweight='bold')
        ax2.set_ylabel('Win Rate (%)')
        ax2.tick_params(axis='x', rotation=45)
        
        # Total Volume by Sport
        bars3 = ax3.bar(sport_metrics['sport'], sport_metrics['stake'],
                       color=plt.cm.coolwarm(np.linspace(0, 1, len(sport_metrics))))
        ax3.set_title('Total Volume by Sport', fontsize=14, fontweight='bold')
        ax3.set_ylabel('Total Stake ($)')
        ax3.tick_params(axis='x', rotation=45)
        
        # Profit Distribution
        ax4.pie(sport_metrics['profit'], labels=sport_metrics['sport'], autopct='%1.1f%%')
        ax4.set_title('Profit Distribution by Sport', fontsize=14, fontweight='bold')
        
        plt.tight_layout()
        plt.savefig(f'{self.output_dir}/sport_performance.png', dpi=300, bbox_inches='tight')
        plt.close()
        
    def plot_bookmaker_comparison(self, bet_data):
        """Create bookmaker performance comparison"""
        bookmaker_metrics = bet_data.groupby('bookmaker').agg({
            'profit': 'sum',
            'stake': 'sum',
            'odds': 'mean',
            'outcome': lambda x: (x == 'win').mean() * 100
        }).reset_index()
        bookmaker_metrics['roi'] = (bookmaker_metrics['profit'] / bookmaker_metrics['stake']) * 100
        
        fig = make_subplots(
            rows=2, cols=2,
            subplot_titles=('ROI Comparison', 'Average Odds', 'Win Rate', 'Total Volume'),
            specs=[[{"secondary_y": False}, {"secondary_y": False}],
                   [{"secondary_y": False}, {"secondary_y": False}]]
        )
        
        # ROI Comparison
        fig.add_trace(
            go.Bar(x=bookmaker_metrics['bookmaker'], y=bookmaker_metrics['roi'],
                  name='ROI (%)', marker_color='lightblue'),
            row=1, col=1
        )
        
        # Average Odds
        fig.add_trace(
            go.Bar(x=bookmaker_metrics['bookmaker'], y=bookmaker_metrics['odds'],
                  name='Avg Odds', marker_color='lightgreen'),
            row=1, col=2
        )
        
        # Win Rate
        fig.add_trace(
            go.Bar(x=bookmaker_metrics['bookmaker'], y=bookmaker_metrics['outcome'],
                  name='Win Rate (%)', marker_color='lightyellow'),
            row=2, col=1
        )
        
        # Total Volume
        fig.add_trace(
            go.Bar(x=bookmaker_metrics['bookmaker'], y=bookmaker_metrics['stake'],
                  name='Volume ($)', marker_color='lightcoral'),
            row=2, col=2
        )
        
        fig.update_layout(height=800, showlegend=False, 
                         title_text="Bookmaker Performance Analysis")
        fig.write_html(f'{self.output_dir}/bookmaker_comparison.html')
        
    def plot_surebet_analysis(self, surebet_data):
        """Create SureBet opportunity analysis"""
        if surebet_data.empty:
            print("No SureBet data available for analysis")
            return
            
        surebet_data['date'] = pd.to_datetime(surebet_data['created_at']).dt.date
        daily_surebets = surebet_data.groupby('date').agg({
            'profit_margin': ['count', 'mean', 'max'],
            'total_stake': 'sum'
        }).reset_index()
        
        daily_surebets.columns = ['date', 'count', 'avg_margin', 'max_margin', 'total_volume']
        
        fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(16, 12))
        
        # Daily SureBet Count
        ax1.bar(daily_surebets['date'], daily_surebets['count'], alpha=0.7)
        ax1.set_title('Daily SureBet Opportunities', fontweight='bold')
        ax1.set_ylabel('Number of SureBets')
        ax1.tick_params(axis='x', rotation=45)
        
        # Average Margin Trend
        ax2.plot(daily_surebets['date'], daily_surebets['avg_margin'], 
                marker='o', linewidth=2)
        ax2.set_title('Average Profit Margin Trend', fontweight='bold')
        ax2.set_ylabel('Average Margin (%)')
        ax2.tick_params(axis='x', rotation=45)
        
        # Volume Distribution
        ax3.bar(daily_surebets['date'], daily_surebets['total_volume'], 
               color='green', alpha=0.7)
        ax3.set_title('Daily SureBet Volume', fontweight='bold')
        ax3.set_ylabel('Total Volume ($)')
        ax3.tick_params(axis='x', rotation=45)
        
        # Profit Margin Distribution
        ax4.hist(surebet_data['profit_margin'], bins=20, alpha=0.7, color='orange')
        ax4.set_title('Profit Margin Distribution', fontweight='bold')
        ax4.set_xlabel('Profit Margin (%)')
        ax4.set_ylabel('Frequency')
        
        plt.tight_layout()
        plt.savefig(f'{self.output_dir}/surebet_analysis.png', dpi=300, bbox_inches='tight')
        plt.close()
        
    def plot_kelly_criterion_analysis(self, bet_data):
        """Analyze Kelly Criterion usage and effectiveness"""
        # Filter bets with Kelly data
        kelly_bets = bet_data[bet_data['kelly_fraction'].notna() & (bet_data['kelly_fraction'] > 0)]
        
        if kelly_bets.empty:
            print("No Kelly Criterion data available")
            return
            
        fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(16, 12))
        
        # Kelly Fraction Distribution
        ax1.hist(kelly_bets['kelly_fraction'], bins=20, alpha=0.7, color='purple')
        ax1.set_title('Kelly Fraction Distribution', fontweight='bold')
        ax1.set_xlabel('Kelly Fraction')
        ax1.set_ylabel('Frequency')
        
        # Kelly vs ROI Correlation
        ax2.scatter(kelly_bets['kelly_fraction'], 
                   (kelly_bets['profit'] / kelly_bets['stake']) * 100,
                   alpha=0.6)
        ax2.set_title('Kelly Fraction vs ROI', fontweight='bold')
        ax2.set_xlabel('Kelly Fraction')
        ax2.set_ylabel('ROI (%)')
        
        # Confidence vs Performance
        ax3.scatter(kelly_bets['confidence'], 
                   (kelly_bets['profit'] / kelly_bets['stake']) * 100,
                   alpha=0.6, color='green')
        ax3.set_title('Confidence Score vs ROI', fontweight='bold')
        ax3.set_xlabel('Confidence Score')
        ax3.set_ylabel('ROI (%)')
        
        # Kelly Fraction vs Win Rate
        kelly_bins = pd.cut(kelly_bets['kelly_fraction'], bins=10)
        kelly_winrate = kelly_bets.groupby(kelly_bins)['outcome'].apply(
            lambda x: (x == 'win').mean() * 100
        )
        ax4.bar(range(len(kelly_winrate)), kelly_winrate.values, alpha=0.7, color='red')
        ax4.set_title('Kelly Fraction vs Win Rate', fontweight='bold')
        ax4.set_xlabel('Kelly Fraction Bins')
        ax4.set_ylabel('Win Rate (%)')
        
        plt.tight_layout()
        plt.savefig(f'{self.output_dir}/kelly_analysis.png', dpi=300, bbox_inches='tight')
        plt.close()
        
    def generate_executive_summary(self, metrics, start_date, end_date):
        """Generate executive summary report"""
        summary = f"""
# TaskFlow Monthly Analytics Report
**Period:** {start_date} to {end_date}
**Generated:** {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}

## Executive Summary

### Key Performance Indicators
- **Total Bets Placed:** {metrics['total_bets']:,}
- **Total Amount Wagered:** ${metrics['total_wagered']:,.2f}
- **Total Profit/Loss:** ${metrics['total_profit']:,.2f}
- **Average ROI:** {metrics['avg_roi']:.2f}%
- **Win Rate:** {metrics['win_rate']:.1f}%
- **Average Odds:** {metrics['avg_odds']:.2f}

### Kelly Criterion Analysis
- **Average Kelly Fraction:** {metrics['kelly_avg']:.3f}
- **Average Confidence Score:** {metrics['confidence_avg']:.2f}

### Strategic Insights
1. **Performance Trend:** {'Positive' if metrics['total_profit'] > 0 else 'Negative'} profit trajectory
2. **Risk Management:** Kelly Criterion implementation shows {'conservative' if metrics['kelly_avg'] < 0.1 else 'aggressive'} approach
3. **Market Efficiency:** Average odds of {metrics['avg_odds']:.2f} indicate {'efficient' if metrics['avg_odds'] < 2.0 else 'diverse'} market selection

### Recommendations
1. **Optimize Bet Selection:** Focus on higher confidence score opportunities
2. **Bankroll Management:** {'Increase' if metrics['avg_roi'] > 5 else 'Maintain'} Kelly fractions for better growth
3. **Sport Diversification:** {'Maintain' if metrics['total_bets'] > 100 else 'Expand'} current sport portfolio

## Detailed Analysis
Refer to the generated charts and visualizations for comprehensive insights:
- Daily ROI Trend Analysis
- Sport Performance Breakdown  
- Bookmaker Comparison
- SureBet Opportunity Analysis
- Kelly Criterion Effectiveness

---
*Report generated by TaskFlow Analytics Engine v2.0*
        """
        
        with open(f'{self.output_dir}/executive_summary.md', 'w') as f:
            f.write(summary)
            
    def generate_monthly_report(self, month=None, year=None):
        """Generate complete monthly analytics report"""
        if not self.connect_database():
            return False
            
        # Calculate date range
        if month is None or year is None:
            today = datetime.now()
            month = today.month - 1 if today.month > 1 else 12
            year = today.year if today.month > 1 else today.year - 1
            
        start_date = datetime(year, month, 1)
        end_date = datetime(year, month + 1, 1) - timedelta(days=1) if month < 12 else datetime(year + 1, 1, 1) - timedelta(days=1)
        
        print(f"📊 Generating analytics report for {start_date.strftime('%B %Y')}")
        
        # Fetch data
        print("📥 Fetching betting data...")
        bet_data = self.fetch_bet_results(start_date, end_date)
        
        print("📥 Fetching SureBet data...")
        surebet_data = self.fetch_surebet_data(start_date, end_date)
        
        if bet_data.empty:
            print("⚠️ No betting data found for the specified period")
            return False
            
        # Generate metrics
        print("📈 Calculating performance metrics...")
        metrics = self.generate_performance_summary(bet_data)
        
        # Generate visualizations
        print("📊 Creating visualizations...")
        self.plot_daily_roi_trend(bet_data)
        self.plot_sport_performance(bet_data)
        self.plot_bookmaker_comparison(bet_data)
        self.plot_surebet_analysis(surebet_data)
        self.plot_kelly_criterion_analysis(bet_data)
        
        # Generate executive summary
        print("📝 Generating executive summary...")
        self.generate_executive_summary(metrics, start_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d'))
        
        print(f"✅ Monthly report generated successfully!")
        print(f"📁 Reports saved to: {self.output_dir}/")
        
        self.conn.close()
        return True

if __name__ == "__main__":
    analytics = TaskFlowAnalytics()
    
    # Generate report for current month
    success = analytics.generate_monthly_report()
    
    if success:
        print("\n🎯 Report Generation Complete!")
        print("📈 Key files generated:")
        print("  - executive_summary.md")
        print("  - daily_roi_trend.png")
        print("  - sport_performance.png")
        print("  - bookmaker_comparison.html")
        print("  - surebet_analysis.png")
        print("  - kelly_analysis.png")
    else:
        print("❌ Report generation failed. Check database connection and data availability.")