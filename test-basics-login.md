# Test Login Basics - Debugging Session Flow

## 🔍 PROBLEMA IDENTIFICATO
- handleLogin('basics') viene chiamato correttamente dal frontend
- URL generato: `/api/login?plan=basics`
- Ma nel server: `selectedPlan: undefined`
- User risultante: `plan: 'free'` invece di `plan: 'basics'`

## 🐛 DEBUGGING AGGIUNTO

### server/replitAuth.ts
1. **Login endpoint**: Log del parametro plan e session storage
2. **Verify callback**: Log del selectedPlan recuperato dalla session

### Expected Flow:
```
1. Click "Basics" → handleLogin('basics')
2. Browser: GET /api/login?plan=basics
3. Server: req.session.selectedPlan = 'basics'
4. OIDC redirect e callback
5. Verify: selectedPlan = 'basics' dalla session
6. upsertUser: plan='basics', role='user'
```

### Actual Flow (Problematico):
```
1. Click "Basics" → handleLogin('basics') ✅
2. Browser: GET /api/login?plan=basics ✅
3. Server: selectedPlan = undefined ❌
4. upsertUser: plan='free', role='user' ❌
```

## 🧪 TEST PLAN
1. Logout completo per pulire sessione
2. Click su "Basics" piano
3. Controllare console logs per:
   - `Login request - plan: basics`
   - `Verify callback - selectedPlan: basics`
4. Verificare user finale ha `plan: 'basics'`

## 🎯 OBIETTIVO
- Login Basics → `{ plan: 'basics', role: 'user' }` 
- Access Level → 1 (Basics features only)
- UI → Dovrebbe mostrare limitazioni per Standard/Premium features

## 📊 STATUS
- ✅ Debugging logs aggiunti
- ⏳ Awaiting test con click su Basics
- 🔧 Ready per fix session se necessario