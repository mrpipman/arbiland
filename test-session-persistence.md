# Session Persistence Fix - OAuth Flow

## 🔍 PROBLEMA IDENTIFICATO (6:33 AM)
```
Login request - plan: basics session.selectedPlan: basics ✅
Verify callback - selectedPlan from session: undefined session: undefined ❌
```

**Root Cause**: Session non persiste attraverso il redirect OAuth di Replit Auth

## ⚡ CORREZIONI APPLICATE

### 1. Force Session Save Before OAuth Redirect
```typescript
// PRIMA (Session non salvata prima del redirect):
(req.session as any).selectedPlan = plan;
passport.authenticate(...)(req, res, next);

// DOPO (Force session save):
(req.session as any).selectedPlan = plan;
req.session.save((err) => {
  if (!err) {
    passport.authenticate(...)(req, res, next);
  }
});
```

### 2. Session Configuration Updates
```typescript
// PRIMA:
saveUninitialized: false

// DOPO:
saveUninitialized: true,  // For OAuth flow
sameSite: 'lax'          // OAuth compatibility
```

## 🧪 TEST SCENARIO
1. **Logout** completo
2. **Click Basics** → Dovrebbe loggare `session saved with selectedPlan: basics`
3. **OAuth Callback** → Dovrebbe loggare `selectedPlan from session: basics`
4. **Final User** → Dovrebbe avere `plan: 'basics', role: 'user'`

## 📊 EXPECTED LOGS
```
Login request - plan: basics session saved with selectedPlan: basics
Verify callback - selectedPlan from session: basics
upsertUser - selectedPlan: basics userData: { plan: 'basics', role: 'user' }
```

## 🎯 OBIETTIVO
- Login Basics → Access Level 1 (limited features)
- Mostrare UpgradeModal per features Standard/Premium
- NO più accesso admin automatico

## 📝 STATUS
- ✅ Session save forzato prima OAuth redirect
- ✅ Session config aggiornata per OAuth compatibility
- ⏳ Ready per test definitivo con Basics login