# @arbiboard/sdk

Official TypeScript SDK for ArbiBoard API - Sports arbitrage betting platform with ML predictions.

## Installation

```bash
npm install @arbiboard/sdk
```

## Quick Start

```typescript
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
```

## Autenticazione

Tutte le API richiedono una chiave API valida. Ottieni la tua chiave dal [dashboard ArbiBoard](https://arbiboard.app/dashboard).

```typescript
const config = new Configuration({
  basePath: 'https://api.arbiboard.app',
  apiKey: 'your-api-key-here'  // Header X-API-KEY
});
```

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
