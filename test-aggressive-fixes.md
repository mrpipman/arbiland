# Test Correzioni Aggressive - Sistema Role

## 🚨 PROBLEMA IDENTIFICATO (6:24 AM)
- User esistente mantiene `role='admin'` nel database
- `upsertUser` non sovrascriveva role esistente per piani non-admin
- Risultato: Sempre accesso admin indipendentemente dal piano selezionato

## ⚡ CORREZIONI AGGRESSIVE APPLICATE

### 1. server/storage.ts - upsertUser()
```typescript
// PRIMA (Preservava role esistente):
if (userData.role) {
  updates.role = userData.role;
}

// DOPO (SEMPRE aggiorna role):
updates.role = userData.role || 'user';
```

### 2. server/replitAuth.ts - upsertUser()  
```typescript
// PRIMA (Role opzionale):
if (selectedPlan === 'admin') {
  userData.role = 'admin';
}

// DOPO (SEMPRE esplicito):
role: selectedPlan === 'admin' ? 'admin' : 'user'
```

### 3. Console Logging Aggiunto
- Debug del processo di assegnazione role durante login
- Verifica selectedPlan → role mapping

## 🧪 TEST SCENARIO
1. **Logout completo** per cancellare sessione
2. **Login Basics** → Dovrebbe settare role='user', plan='basics'
3. **Verifica Access Level** → Dovrebbe essere 1, non 999
4. **Login Admin** → Dovrebbe settare role='admin', plan='premium'

## 📊 STATUS ATTUALE
- ✅ Correzioni aggressive applicate
- ✅ Server riavviato automaticamente
- ⏳ Awaiting test con logout/login completo
- 🎯 Obiettivo: role='user' per piani utente, role='admin' solo per admin login

## 🔧 PROSSIMI PASSI
1. User fa logout completo dalla piattaforma
2. Testa login con piano "Basics" dalla landing
3. Verifica se mostra accesso limitato (non admin)
4. Se funziona, testa altri piani
5. Conferma admin login mantiene accesso completo