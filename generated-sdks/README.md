# ArbiBoard SDK Clients

SDK client generati automaticamente dall'OpenAPI specification per la piattaforma ArbiBoard.

## Pacchetti Generati

### TypeScript SDK (@arbiboard/sdk)
- **Percorso**: `typescript/`
- **Installazione**: `npm install @arbiboard/sdk`
- **Target**: Node.js e Browser
- **Features**: TypeScript types, Tree-shaking, ESM/CJS

### Python SDK (arbiboard-sdk)
- **Percorso**: `python/`
- **Installazione**: `pip install arbiboard-sdk`
- **Target**: Python 3.8+
- **Features**: Type hints, AsyncIO support, Comprehensive error handling

## Sviluppo

Per rigenerare gli SDK dopo modifiche all'OpenAPI spec:

```bash
npm run generate-sdk
```

## Testing

Testa gli SDK generati:

```bash
npm run test-sdk
```

## Pubblicazione

Gli SDK possono essere pubblicati su npm e PyPI usando i rispettivi package.json e setup.py.

### NPM
```bash
cd typescript/
npm publish
```

### PyPI
```bash
cd python/
python setup.py sdist bdist_wheel
twine upload dist/*
```

---

Generato automaticamente da ArbiBoard SDK Generator v1.0.0
