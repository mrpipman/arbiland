#!/bin/bash

# Script per generare SDK client TypeScript e Python da OpenAPI spec
# Usa @openapitools/openapi-generator-cli per creare pacchetti npm e pip

set -e

echo "🚀 Generazione SDK Client ArbiBoard..."

# Directory di lavoro
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
OPENAPI_SPEC="$PROJECT_ROOT/monitoring/openapi.json"
SDK_OUTPUT_DIR="$PROJECT_ROOT/generated-sdks"

# Verifica che il file OpenAPI esista
if [ ! -f "$OPENAPI_SPEC" ]; then
    echo "❌ Errore: File OpenAPI non trovato in $OPENAPI_SPEC"
    exit 1
fi

echo "📝 Usando OpenAPI spec: $OPENAPI_SPEC"

# Pulisci directory precedenti
rm -rf "$SDK_OUTPUT_DIR"
mkdir -p "$SDK_OUTPUT_DIR"

# Funzione per generare SDK TypeScript
generate_typescript_sdk() {
    echo "🔧 Generando SDK TypeScript..."
    
    npx @openapitools/openapi-generator-cli generate \
        -i "$OPENAPI_SPEC" \
        -g typescript-fetch \
        -o "$SDK_OUTPUT_DIR/typescript" \
        --package-name "@arbiboard/sdk" \
        -c "$SCRIPT_DIR/ts-generator-config.yaml"
    
    # Crea package.json per il pacchetto TypeScript
    cat > "$SDK_OUTPUT_DIR/typescript/package.json" << EOF
{
  "name": "@arbiboard/sdk",
  "version": "1.0.0",
  "description": "Official TypeScript SDK for ArbiBoard API - Sports arbitrage betting platform",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "test": "jest",
    "prepublishOnly": "npm run build"
  },
  "keywords": [
    "arbiboard",
    "sports",
    "betting",
    "arbitrage",
    "surebet",
    "ml",
    "api",
    "sdk",
    "typescript"
  ],
  "author": "ArbiBoard Team <support@arbiboard.app>",
  "license": "MIT",
  "homepage": "https://arbiboard.app",
  "repository": {
    "type": "git",
    "url": "https://github.com/arbiboard/sdk-typescript.git"
  },
  "bugs": {
    "url": "https://github.com/arbiboard/sdk-typescript/issues"
  },
  "dependencies": {
    "node-fetch": "^3.3.2"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0",
    "jest": "^29.0.0",
    "@types/jest": "^29.0.0"
  },
  "files": [
    "dist/**/*",
    "README.md"
  ]
}
EOF

    # Crea README per TypeScript SDK
    cat > "$SDK_OUTPUT_DIR/typescript/README.md" << EOF
# @arbiboard/sdk

Official TypeScript SDK for ArbiBoard API - Sports arbitrage betting platform with ML predictions.

## Installation

\`\`\`bash
npm install @arbiboard/sdk
\`\`\`

## Quick Start

\`\`\`typescript
import { ArbiboardApi, Configuration } from '@arbiboard/sdk';

// Configurazione con API key
const config = new Configuration({
  basePath: 'https://api.arbiboard.app',
  apiKey: 'your-api-key-here'
});

const api = new ArbiboardApi(config);

// Ottieni SureBets disponibili
async function getSurebets() {
  try {
    const response = await api.getSurebets({
      sport: 'football',
      minProfit: 2.0,
      limit: 10
    });
    
    console.log('SureBets trovate:', response.surebets);
    return response.surebets;
  } catch (error) {
    console.error('Errore API:', error);
  }
}

// Predizioni ML
async function getPrediction() {
  try {
    const response = await api.predictProbability({
      match: {
        homeTeam: 'Manchester United',
        awayTeam: 'Liverpool',
        league: 'Premier League'
      },
      features: {
        homeRecentForm: 0.8,
        awayRecentForm: 0.75,
        headToHead: 0.6,
        marketLiquidity: 0.9,
        oddsMovement: 0.15
      }
    });
    
    console.log('Predizione ML:', response);
    return response;
  } catch (error) {
    console.error('Errore predizione:', error);
  }
}

// Calcola stakes Dutch matching
async function calculateStakes() {
  try {
    const response = await api.calculateDutchStakes({
      bankroll: 1000,
      markets: [
        { bookmaker: 'bet365', selection: 'Man United Win', odds: 2.8 },
        { bookmaker: 'pinnacle', selection: 'Liverpool Win', odds: 4.5 },
        { bookmaker: 'william-hill', selection: 'Draw', odds: 2.9 }
      ],
      commission: 0.01,
      slippage: 0.005
    });
    
    console.log('Stakes ottimali:', response.stakes);
    console.log('Profitto garantito:', response.profit);
    return response;
  } catch (error) {
    console.error('Errore calcolo stakes:', error);
  }
}
\`\`\`

## Autenticazione

Tutte le API richiedono una chiave API valida. Ottieni la tua chiave dal [dashboard ArbiBoard](https://arbiboard.app/dashboard).

\`\`\`typescript
const config = new Configuration({
  basePath: 'https://api.arbiboard.app',
  apiKey: 'your-api-key-here'  // Header X-API-KEY
});
\`\`\`

## Funzionalità

- **SureBets**: Opportunità di arbitraggio sportivo in tempo reale
- **ML Predictions**: Predizioni probabilità usando LSTM, MLP e Isolation Forest
- **Dutch Matching**: Calcolo stakes ottimali per arbitraggio
- **Notifications**: Gestione notifiche personalizzate
- **Background Sync**: Supporto offline con sincronizzazione automatica

## Documentazione

Per la documentazione completa dell'API, visita: https://arbiboard.app/docs

## Supporto

- Email: support@arbiboard.app
- GitHub Issues: https://github.com/arbiboard/sdk-typescript/issues
- Documentazione: https://arbiboard.app/docs

## Licenza

MIT License - vedi [LICENSE](LICENSE) per dettagli.
EOF

    echo "✅ SDK TypeScript generato in: $SDK_OUTPUT_DIR/typescript"
}

# Funzione per generare SDK Python
generate_python_sdk() {
    echo "🐍 Generando SDK Python..."
    
    npx @openapitools/openapi-generator-cli generate \
        -i "$OPENAPI_SPEC" \
        -g python \
        -o "$SDK_OUTPUT_DIR/python" \
        --package-name "arbiboard_sdk" \
        -c "$SCRIPT_DIR/py-generator-config.yaml"
    
    # Modifica setup.py per il pacchetto Python
    cat > "$SDK_OUTPUT_DIR/python/setup.py" << EOF
from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="arbiboard-sdk",
    version="1.0.0",
    author="ArbiBoard Team",
    author_email="support@arbiboard.app",
    description="Official Python SDK for ArbiBoard API - Sports arbitrage betting platform",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/arbiboard/sdk-python",
    project_urls={
        "Bug Tracker": "https://github.com/arbiboard/sdk-python/issues",
        "Documentation": "https://arbiboard.app/docs",
        "Homepage": "https://arbiboard.app"
    },
    classifiers=[
        "Development Status :: 5 - Production/Stable",
        "Intended Audience :: Developers",
        "License :: OSI Approved :: MIT License",
        "Operating System :: OS Independent",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
        "Topic :: Software Development :: Libraries :: Python Modules",
        "Topic :: Internet :: WWW/HTTP :: Dynamic Content",
        "Topic :: Office/Business :: Financial :: Investment"
    ],
    package_dir={"": "."},
    packages=find_packages(),
    python_requires=">=3.8",
    install_requires=[
        "urllib3>=1.25.3",
        "python-dateutil",
        "certifi",
        "typing-extensions>=4.0.0"
    ],
    keywords=[
        "arbiboard",
        "sports",
        "betting", 
        "arbitrage",
        "surebet",
        "ml",
        "api",
        "sdk",
        "python"
    ]
)
EOF

    # Crea README per Python SDK
    cat > "$SDK_OUTPUT_DIR/python/README.md" << EOF
# arbiboard-sdk

Official Python SDK for ArbiBoard API - Sports arbitrage betting platform with ML predictions.

## Installation

\`\`\`bash
pip install arbiboard-sdk
\`\`\`

## Quick Start

\`\`\`python
import arbiboard_sdk
from arbiboard_sdk.rest import ApiException
from arbiboard_sdk.configuration import Configuration

# Configurazione con API key
config = Configuration(
    host='https://api.arbiboard.app',
    api_key={'ApiKeyAuth': 'your-api-key-here'}
)

# Crea client API
with arbiboard_sdk.ApiClient(config) as api_client:
    # API per SureBets
    surebets_api = arbiboard_sdk.SureBetsApi(api_client)
    
    # API per ML predictions
    ml_api = arbiboard_sdk.MachineLearningApi(api_client)
    
    # API per Dutch matching
    dutch_api = arbiboard_sdk.DutchMatchingApi(api_client)

# Ottieni SureBets disponibili
def get_surebets():
    try:
        response = surebets_api.get_surebets(
            sport='football',
            min_profit=2.0,
            limit=10
        )
        
        print(f"SureBets trovate: {len(response.surebets)}")
        for surebet in response.surebets:
            print(f"- {surebet.event}: {surebet.profit_margin}% profit")
        
        return response.surebets
    except ApiException as e:
        print(f"Errore API: {e}")

# Predizioni ML
def get_prediction():
    try:
        prediction_request = arbiboard_sdk.MLPredictionRequest(
            match=arbiboard_sdk.MatchInfo(
                home_team="Manchester United",
                away_team="Liverpool", 
                league="Premier League"
            ),
            features=arbiboard_sdk.FeatureSet(
                home_recent_form=0.8,
                away_recent_form=0.75,
                head_to_head=0.6,
                market_liquidity=0.9,
                odds_movement=0.15
            )
        )
        
        response = ml_api.predict_probability(prediction_request)
        
        print("Predizione ML:")
        print(f"- Home Win: {response.true_probability.home_win:.2%}")
        print(f"- Draw: {response.true_probability.draw:.2%}")
        print(f"- Away Win: {response.true_probability.away_win:.2%}")
        print(f"- Value Bet: {response.value_classification.is_value_bet}")
        print(f"- Confidence: {response.value_classification.confidence:.2%}")
        
        return response
    except ApiException as e:
        print(f"Errore predizione: {e}")

# Calcola stakes Dutch matching
def calculate_stakes():
    try:
        stakes_request = arbiboard_sdk.DutchStakes(
            bankroll=1000,
            markets=[
                arbiboard_sdk.Market(bookmaker='bet365', selection='Man United Win', odds=2.8),
                arbiboard_sdk.Market(bookmaker='pinnacle', selection='Liverpool Win', odds=4.5),
                arbiboard_sdk.Market(bookmaker='william-hill', selection='Draw', odds=2.9)
            ],
            commission=0.01,
            slippage=0.005
        )
        
        response = dutch_api.calculate_dutch_stakes(stakes_request)
        
        print("Stakes ottimali:")
        for stake in response.stakes:
            print(f"- {stake.bookmaker}: €{stake.stake:.2f}")
        
        print(f"Stake totale: €{response.total_stake:.2f}")
        print(f"Profitto garantito: €{response.profit:.2f} ({response.profit_margin:.2f}%)")
        
        return response
    except ApiException as e:
        print(f"Errore calcolo stakes: {e}")

# Esempio d'uso
if __name__ == "__main__":
    # Testa le funzionalità
    surebets = get_surebets()
    prediction = get_prediction()
    stakes = calculate_stakes()
\`\`\`

## Autenticazione

Tutte le API richiedono una chiave API valida. Ottieni la tua chiave dal [dashboard ArbiBoard](https://arbiboard.app/dashboard).

\`\`\`python
config = Configuration(
    host='https://api.arbiboard.app',
    api_key={'ApiKeyAuth': 'your-api-key-here'}  # Header X-API-KEY
)
\`\`\`

## Funzionalità

- **SureBets**: Opportunità di arbitraggio sportivo in tempo reale
- **ML Predictions**: Predizioni probabilità usando LSTM, MLP e Isolation Forest
- **Dutch Matching**: Calcolo stakes ottimali per arbitraggio
- **Notifications**: Gestione notifiche personalizzate
- **Background Sync**: Supporto offline con sincronizzazione automatica

## Gestione Errori

\`\`\`python
from arbiboard_sdk.rest import ApiException

try:
    response = api.get_surebets()
except ApiException as e:
    if e.status == 401:
        print("API key non valida")
    elif e.status == 429:
        print("Rate limit superato")
    else:
        print(f"Errore API: {e.status} - {e.reason}")
\`\`\`

## Documentazione

Per la documentazione completa dell'API, visita: https://arbiboard.app/docs

## Supporto

- Email: support@arbiboard.app
- GitHub Issues: https://github.com/arbiboard/sdk-python/issues
- Documentazione: https://arbiboard.app/docs

## Licenza

MIT License - vedi [LICENSE](LICENSE) per dettagli.
EOF

    echo "✅ SDK Python generato in: $SDK_OUTPUT_DIR/python"
}

# Genera entrambi gli SDK
echo "🔄 Generando SDK client..."

generate_typescript_sdk
generate_python_sdk

# Crea summary delle operazioni
cat > "$SDK_OUTPUT_DIR/README.md" << EOF
# ArbiBoard SDK Clients

SDK client generati automaticamente dall'OpenAPI specification per la piattaforma ArbiBoard.

## Pacchetti Generati

### TypeScript SDK (@arbiboard/sdk)
- **Percorso**: \`typescript/\`
- **Installazione**: \`npm install @arbiboard/sdk\`
- **Target**: Node.js e Browser
- **Features**: TypeScript types, Tree-shaking, ESM/CJS

### Python SDK (arbiboard-sdk)
- **Percorso**: \`python/\`
- **Installazione**: \`pip install arbiboard-sdk\`
- **Target**: Python 3.8+
- **Features**: Type hints, AsyncIO support, Comprehensive error handling

## Sviluppo

Per rigenerare gli SDK dopo modifiche all'OpenAPI spec:

\`\`\`bash
npm run generate-sdk
\`\`\`

## Testing

Testa gli SDK generati:

\`\`\`bash
npm run test-sdk
\`\`\`

## Pubblicazione

Gli SDK possono essere pubblicati su npm e PyPI usando i rispettivi package.json e setup.py.

### NPM
\`\`\`bash
cd typescript/
npm publish
\`\`\`

### PyPI
\`\`\`bash
cd python/
python setup.py sdist bdist_wheel
twine upload dist/*
\`\`\`

---

Generato automaticamente da ArbiBoard SDK Generator v1.0.0
EOF

echo ""
echo "🎉 Generazione SDK completata!"
echo ""
echo "📦 SDK Generati:"
echo "   - TypeScript: $SDK_OUTPUT_DIR/typescript (@arbiboard/sdk)"
echo "   - Python: $SDK_OUTPUT_DIR/python (arbiboard-sdk)"
echo ""
echo "📝 Prossimi passi:"
echo "   1. Testa gli SDK: npm run test-sdk"
echo "   2. Build TypeScript: cd generated-sdks/typescript && npm run build"
echo "   3. Pubblica su npm/PyPI quando pronto"
echo ""