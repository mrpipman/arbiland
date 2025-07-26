
#!/usr/bin/env python3
import zipfile
import os
import json

def analyze_ui_layout(zip_path):
    """Analizza il layout UI e i componenti di un file ZIP."""
    ui_components = {
        'pages': [],
        'components': [],
        'layouts': [],
        'styles': [],
        'ui_libraries': [],
        'navigation': [],
        'forms': [],
        'modals': []
    }
    
    try:
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            file_list = zip_ref.namelist()
            
            print(f"\n=== ANALISI LAYOUT UI: {os.path.basename(zip_path)} ===")
            print(f"File totali: {len(file_list)}")
            
            for file_path in file_list:
                if file_path.endswith('/'):
                    continue
                    
                filename = file_path.split('/')[-1]
                directory = '/'.join(file_path.split('/')[:-1]).lower()
                
                # Analizza componenti UI
                if any(keyword in directory for keyword in ['component', 'ui', 'widget']):
                    if filename.endswith(('.tsx', '.jsx', '.vue', '.svelte')):
                        ui_components['components'].append(file_path)
                
                # Analizza pagine e layout
                elif any(keyword in directory for keyword in ['page', 'view', 'screen']):
                    if filename.endswith(('.tsx', '.jsx', '.vue', '.svelte')):
                        ui_components['pages'].append(file_path)
                
                elif any(keyword in directory for keyword in ['layout', 'template']):
                    if filename.endswith(('.tsx', '.jsx', '.vue', '.svelte')):
                        ui_components['layouts'].append(file_path)
                
                # Analizza stili
                elif filename.endswith(('.css', '.scss', '.sass', '.less', '.module.css')):
                    ui_components['styles'].append(file_path)
                
                # Analizza navigazione
                elif any(keyword in filename.lower() for keyword in ['nav', 'menu', 'sidebar', 'header', 'footer']):
                    if filename.endswith(('.tsx', '.jsx', '.vue', '.svelte')):
                        ui_components['navigation'].append(file_path)
                
                # Analizza form e modali
                elif any(keyword in filename.lower() for keyword in ['form', 'input', 'field']):
                    if filename.endswith(('.tsx', '.jsx', '.vue', '.svelte')):
                        ui_components['forms'].append(file_path)
                
                elif any(keyword in filename.lower() for keyword in ['modal', 'dialog', 'popup']):
                    if filename.endswith(('.tsx', '.jsx', '.vue', '.svelte')):
                        ui_components['modals'].append(file_path)
            
            # Genera report di confronto
            print_ui_comparison_report(ui_components)
            return ui_components
            
    except Exception as e:
        print(f"Errore nell'analisi di {zip_path}: {e}")
        return ui_components

def print_ui_comparison_report(ui_components):
    """Stampa un report di confronto dei componenti UI."""
    print("\n" + "="*60)
    print("REPORT COMPONENTI UI")
    print("="*60)
    
    for category, files in ui_components.items():
        if files:
            print(f"\n{category.upper()} ({len(files)} file):")
            for i, file_path in enumerate(files[:10]):  # Mostra primi 10
                print(f"  - {file_path}")
            if len(files) > 10:
                print(f"  ... e altri {len(files) - 10}")

def extract_ui_samples(zip_path, output_dir="ui_samples"):
    """Estrae campioni di codice UI per revisione manuale."""
    important_ui_files = [
        # Layout principali
        'layout.tsx', 'layout.jsx', 'app.tsx', 'app.jsx',
        'index.tsx', 'index.jsx', 'main.tsx', 'main.jsx',
        
        # Componenti chiave
        'header.tsx', 'footer.tsx', 'sidebar.tsx', 'navigation.tsx',
        'navbar.tsx', 'menu.tsx',
        
        # Stili globali
        'globals.css', 'index.css', 'app.css', 'main.css',
        'tailwind.config.js', 'tailwind.config.ts'
    ]
    
    extracted_samples = []
    
    try:
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            all_files = zip_ref.namelist()
            
            print(f"\n=== ESTRAZIONE CAMPIONI UI ===")
            
            for target in important_ui_files:
                matching_files = [f for f in all_files if target.lower() in f.lower() and not f.endswith('/')]
                
                for file_path in matching_files[:3]:  # Max 3 per tipo
                    try:
                        content = zip_ref.read(file_path).decode('utf-8')
                        print(f"\n{'='*50}")
                        print(f"FILE: {file_path}")
                        print(f"{'='*50}")
                        
                        # Mostra le prime 30 righe per analisi rapida
                        lines = content.split('\n')
                        preview_lines = min(30, len(lines))
                        print('\n'.join(lines[:preview_lines]))
                        
                        if len(lines) > 30:
                            print(f"\n... [File completo: {len(lines)} righe]")
                        
                        extracted_samples.append({
                            'file': file_path,
                            'size': len(content),
                            'lines': len(lines),
                            'preview': '\n'.join(lines[:preview_lines])
                        })
                        
                    except UnicodeDecodeError:
                        print(f"Saltato file binario: {file_path}")
                    except Exception as e:
                        print(f"Errore leggendo {file_path}: {e}")
    
    except Exception as e:
        print(f"Errore nell'estrazione da {zip_path}: {e}")
    
    return extracted_samples

def compare_with_current_ui():
    """Confronta con l'UI corrente del progetto."""
    current_ui_structure = {
        'components': [],
        'pages': [],
        'styles': []
    }
    
    # Analizza struttura corrente
    if os.path.exists('client/src/components'):
        for root, dirs, files in os.walk('client/src/components'):
            for file in files:
                if file.endswith(('.tsx', '.jsx')):
                    current_ui_structure['components'].append(os.path.join(root, file))
    
    if os.path.exists('client/src/pages'):
        for root, dirs, files in os.walk('client/src/pages'):
            for file in files:
                if file.endswith(('.tsx', '.jsx')):
                    current_ui_structure['pages'].append(os.path.join(root, file))
    
    print(f"\n=== STRUTTURA UI CORRENTE ===")
    print(f"Componenti: {len(current_ui_structure['components'])}")
    print(f"Pagine: {len(current_ui_structure['pages'])}")
    
    return current_ui_structure

def main():
    zip_file = 'attached_assets/bitbet-bets-main_1753514959148.zip'
    
    if not os.path.exists(zip_file):
        print(f"File non trovato: {zip_file}")
        return
    
    print("🔍 ANALISI LAYOUT UI PER VALUTAZIONE")
    print("="*80)
    
    # 1. Analizza struttura UI
    ui_components = analyze_ui_layout(zip_file)
    
    # 2. Estrai campioni per revisione
    samples = extract_ui_samples(zip_file)
    
    # 3. Confronta con UI corrente
    current_ui = compare_with_current_ui()
    
    # 4. Genera suggerimenti
    print(f"\n=== SUGGERIMENTI PER DISCUSSIONE ===")
    print("📋 Potenziali miglioramenti da valutare:")
    print("• Layout e struttura componenti")
    print("• Pattern di navigazione")
    print("• Sistemi di design e styling")
    print("• Organizzazione del codice UI")
    print("• Responsive design patterns")
    
    print(f"\n💡 Prossimi passi:")
    print("1. Rivedi i campioni di codice estratti sopra")
    print("2. Identifica pattern interessanti nel nuovo progetto")
    print("3. Discuti quali elementi adottare")
    print("4. Pianifica l'implementazione graduale")

if __name__ == "__main__":
    main()
