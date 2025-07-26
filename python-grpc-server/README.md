# Python gRPC ML Predictor Service

Implementazione Python del servizio gRPC per predizioni ML con FastAPI + grpcio + TensorFlow.

## Struttura

```
python-grpc-server/
├── generate_proto.py       # Script per generare codice Python da proto
├── ml_models.py           # Modelli ML (TrueProbability + ValueBet)
├── grpc_server.py         # Server gRPC implementazione
├── fastapi_server.py      # Server FastAPI con REST API
├── start.py               # Script di avvio unificato
├── generated/             # File protobuf generati automaticamente
│   ├── predict_pb2.py
│   └── predict_pb2_grpc.py
└── README.md
```

## Modelli ML Implementati

### 1. TrueProbabilityModel (LSTM)
- Modello LSTM per predire probabilità vere da cronologia odds
- Input: Sequenze di odds storici (home, draw, away)
- Output: Probabilità [home, draw, away] normalizzate

### 2. ValueBetModel (MLP)
- Modello MLP per classificare value bet
- Input: Features estratte da odds storici
- Output: Boolean flags per identificare value bets

## Servizi gRPC

Implementa i servizi definiti in `proto/predict.proto`:

### PredictTrueProbability
```protobuf
rpc PredictTrueProbability(PredictRequest) returns (PredictResponse);
```

### ClassifyValueBet
```protobuf
rpc ClassifyValueBet(PredictRequest) returns (ClassifyResponse);
```

## API REST (FastAPI)

Endpoint FastAPI disponibili:

- `GET /` - Informazioni servizio
- `GET /health` - Health check con stato gRPC e modelli
- `POST /predict` - Predizione via REST
- `POST /classify` - Classificazione via REST
- `GET /models/status` - Stato dettagliato modelli

## Avvio

### Opzione 1: Script unificato
```bash
cd python-grpc-server
python start.py
```

### Opzione 2: Solo gRPC
```bash
cd python-grpc-server
python generate_proto.py  # Genera protobuf
python grpc_server.py     # Avvia server gRPC su porta 50051
```

### Opzione 3: Solo FastAPI
```bash
cd python-grpc-server
python fastapi_server.py  # Avvia FastAPI su porta 8000
```

## Porte

- **gRPC Server**: 50051
- **FastAPI Server**: 8000

## Test

```bash
# Test health check
curl http://localhost:8000/health

# Test predizione REST
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "odds_history": [
      {"bookmaker": "bet365", "odd": 2.1, "timestamp": 1642680000},
      {"bookmaker": "pinnacle", "odd": 2.0, "timestamp": 1642683600}
    ]
  }'

# Test classificazione REST
curl -X POST http://localhost:8000/classify \
  -H "Content-Type: application/json" \
  -d '{
    "odds_history": [
      {"bookmaker": "bet365", "odd": 2.1, "timestamp": 1642680000}
    ]
  }'
```

## Integrazione con TypeScript

Il client TypeScript può connettersi al server gRPC Python:

```typescript
// Connessione al server Python
const client = new PredictorClient('localhost:50051', grpc.credentials.createInsecure());

// Le chiamate rimangono identiche
const response = await client.PredictTrueProbability(request);
```

## Modelli Production-Ready

I modelli implementati includono:

- **Circuit breaker pattern** per resilienza
- **Fallback predictions** quando i modelli TensorFlow non sono disponibili
- **Feature engineering** realistico da dati odds
- **Logging completo** per monitoring
- **Health checks** per monitoraggio stato