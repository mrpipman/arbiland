# arbiboard-sdk

Official Python SDK for ArbiBoard API - Sports arbitrage betting platform with ML predictions.

## Installation

```bash
pip install arbiboard-sdk
```

## Quick Start

```python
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
```

## Autenticazione

Tutte le API richiedono una chiave API valida. Ottieni la tua chiave dal [dashboard ArbiBoard](https://arbiboard.app/dashboard).

```python
config = Configuration(
    host='https://api.arbiboard.app',
    api_key={'ApiKeyAuth': 'your-api-key-here'}  # Header X-API-KEY
)
```

## Funzionalità

- **SureBets**: Opportunità di arbitraggio sportivo in tempo reale
- **ML Predictions**: Predizioni probabilità usando LSTM, MLP e Isolation Forest
- **Dutch Matching**: Calcolo stakes ottimali per arbitraggio
- **Notifications**: Gestione notifiche personalizzate
- **Background Sync**: Supporto offline con sincronizzazione automatica

## Gestione Errori

```python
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
```

## Documentazione

Per la documentazione completa dell'API, visita: https://arbiboard.app/docs

## Supporto

- Email: support@arbiboard.app
- GitHub Issues: https://github.com/arbiboard/sdk-python/issues
- Documentazione: https://arbiboard.app/docs

## Licenza

MIT License - vedi [LICENSE](LICENSE) per dettagli.
