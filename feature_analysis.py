#!/usr/bin/env python3
import zipfile
import os

def extract_specific_files(zip_path, output_dir):
    """Extract specific feature files for analysis."""
    target_files = [
        # Important new pages we might not have
        'pages/admin/ab-testing.tsx',
        'pages/admin/geo-compliance.tsx', 
        'pages/achievements.tsx',
        'pages/privacy-center.tsx',
        'pages/notifications-center.tsx',
        'pages/user-analytics.tsx',
        'pages/learning-hub.tsx',
        'pages/risk-management.tsx',
        
        # New components that look useful
        'components/PaymentMethods.tsx',
        'components/PlaceBetButton.tsx', 
        'components/SessionScheduleHeatmap.tsx',
        'components/TOSReminder.tsx',
        'components/admin/rate-limit-monitor.tsx',
        'components/admin/geo-compliance-dashboard.tsx',
        'components/ui/consent-banner.tsx',
        'components/ui/gamification-badge.tsx',
        'components/ui/leaderboard.tsx',
        
        # Advanced middleware
        'middleware/consent.ts',
        'middleware/geoBlock.ts', 
        'middleware/security.ts',
        'middleware/rate-limiter.ts',
        
        # Useful utilities and services
        'utils/emailDrip.ts',
        'services/ml-models.ts',
        'grpc-services/notification-service.ts',
        'grpc-services/predictor-service.ts',
        
        # Config files for new features
        'analytics/monthly_report_generator.py',
        'analytics/generate_reports.py',
    ]
    
    extracted_features = []
    
    try:
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            all_files = zip_ref.namelist()
            
            for target in target_files:
                # Find files that contain the target path
                matching_files = [f for f in all_files if target in f and not f.endswith('/')]
                
                for file_path in matching_files:
                    try:
                        content = zip_ref.read(file_path).decode('utf-8')
                        print(f"\n{'='*60}")
                        print(f"FILE: {file_path}")
                        print(f"{'='*60}")
                        
                        # Show first 50 lines or key sections
                        lines = content.split('\n')
                        if len(lines) > 50:
                            print('\n'.join(lines[:30]))
                            print("\n... [truncated] ...")
                            print('\n'.join(lines[-20:]))
                        else:
                            print(content)
                            
                        extracted_features.append({
                            'file': file_path,
                            'size': len(content),
                            'lines': len(lines)
                        })
                        
                    except UnicodeDecodeError:
                        print(f"Skipping binary file: {file_path}")
                    except Exception as e:
                        print(f"Error reading {file_path}: {e}")
                        
    except Exception as e:
        print(f"Error processing {zip_path}: {e}")
    
    return extracted_features

def main():
    zip_files = [
        'NextTailwindPwa (3)_1753513647260.zip',
        'Abc33_1753513675807.zip'  
    ]
    
    print("EXTRACTING KEY FEATURE FILES FOR ANALYSIS")
    print("="*80)
    
    for zip_path in zip_files:
        if os.path.exists(zip_path):
            print(f"\nAnalyzing: {zip_path}")
            features = extract_specific_files(zip_path, 'extracted_features')
            print(f"Extracted {len(features)} feature files")
        else:
            print(f"File not found: {zip_path}")

if __name__ == "__main__":
    main()