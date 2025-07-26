#!/usr/bin/env python3
import zipfile
import os
import json

def analyze_zip_structure(zip_path):
    """Analyze the structure of a ZIP file and extract feature information."""
    features = {
        'components': [],
        'pages': [],
        'services': [],
        'hooks': [],
        'utils': [],
        'middleware': [],
        'api_routes': [],
        'schemas': [],
        'config_files': [],
        'other_features': []
    }
    
    try:
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            file_list = zip_ref.namelist()
            
            print(f"\n=== Analyzing {os.path.basename(zip_path)} ===")
            print(f"Total files: {len(file_list)}")
            
            for file_path in file_list:
                if file_path.endswith('/'):
                    continue
                    
                # Extract filename and directory structure
                parts = file_path.split('/')
                filename = parts[-1]
                directory = '/'.join(parts[:-1]) if len(parts) > 1 else ''
                
                # Categorize files based on path and extension
                if 'components' in directory.lower() and filename.endswith(('.tsx', '.jsx', '.ts', '.js')):
                    features['components'].append(f"{directory}/{filename}")
                elif 'pages' in directory.lower() and filename.endswith(('.tsx', '.jsx', '.ts', '.js')):
                    features['pages'].append(f"{directory}/{filename}")
                elif 'services' in directory.lower() and filename.endswith(('.ts', '.js')):
                    features['services'].append(f"{directory}/{filename}")
                elif 'hooks' in directory.lower() and filename.endswith(('.ts', '.js')):
                    features['hooks'].append(f"{directory}/{filename}")
                elif 'utils' in directory.lower() and filename.endswith(('.ts', '.js')):
                    features['utils'].append(f"{directory}/{filename}")
                elif 'middleware' in directory.lower() and filename.endswith(('.ts', '.js')):
                    features['middleware'].append(f"{directory}/{filename}")
                elif 'api' in directory.lower() and filename.endswith(('.ts', '.js')):
                    features['api_routes'].append(f"{directory}/{filename}")
                elif 'schema' in directory.lower() and filename.endswith(('.ts', '.js')):
                    features['schemas'].append(f"{directory}/{filename}")
                elif filename in ['package.json', 'tsconfig.json', 'tailwind.config.js', 'next.config.js', 'vite.config.ts']:
                    features['config_files'].append(f"{directory}/{filename}")
                elif filename.endswith(('.tsx', '.jsx', '.ts', '.js', '.py')):
                    features['other_features'].append(f"{directory}/{filename}")
            
            # Print summary
            for category, files in features.items():
                if files:
                    print(f"\n{category.upper()} ({len(files)} files):")
                    for file_path in files[:10]:  # Show first 10 files
                        print(f"  - {file_path}")
                    if len(files) > 10:
                        print(f"  ... and {len(files) - 10} more")
            
            return features
    except Exception as e:
        print(f"Error analyzing {zip_path}: {e}")
        return features

def main():
    zip_files = [
        'NextTailwindPwa (3)_1753513647260.zip',
        'Abc33_1753513675807.zip'
    ]
    
    all_features = {}
    
    for zip_path in zip_files:
        if os.path.exists(zip_path):
            features = analyze_zip_structure(zip_path)
            all_features[os.path.basename(zip_path)] = features
        else:
            print(f"File not found: {zip_path}")
    
    # Generate summary report
    print("\n" + "="*80)
    print("FEATURE ANALYSIS SUMMARY")
    print("="*80)
    
    for zip_name, features in all_features.items():
        print(f"\n{zip_name}:")
        total_files = sum(len(files) for files in features.values())
        print(f"  Total relevant files: {total_files}")
        
        for category, files in features.items():
            if files:
                print(f"  {category}: {len(files)} files")

if __name__ == "__main__":
    main()