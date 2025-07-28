# Strategic Analysis - Session Loss Root Cause

## 🎯 GOAL
Login "Basics" → User { plan: 'basics', role: 'user' } → Access Level 1

## 🔍 ROOT CAUSE IDENTIFIED
**Passport Strategy Configuration Missing `passReqToCallback: true`**

### Current Flow (BROKEN):
```
1. Click "Basics" → /api/login?plan=basics
2. Session saves: selectedPlan = 'basics' ✅
3. OAuth redirect → Replit Auth → /api/callback
4. Strategy calls verify(tokens, verified, req?) 
5. req = undefined ❌ (because passReqToCallback not set)
6. req?.session?.selectedPlan = undefined ❌
7. upsertUser gets selectedPlan = undefined
8. Result: plan = 'free', role = 'user' ❌
```

### Expected Flow (FIXED):
```
1. Click "Basics" → /api/login?plan=basics  
2. Session saves: selectedPlan = 'basics' ✅
3. OAuth redirect → Replit Auth → /api/callback
4. Strategy calls verify(req, tokens, verified) with passReqToCallback: true
5. req.session.selectedPlan = 'basics' ✅
6. upsertUser gets selectedPlan = 'basics'
7. Result: plan = 'basics', role = 'user' ✅
```

## 📋 REQUIRED FIXES

### 1. Strategy Configuration
```typescript
// BEFORE (BROKEN):
const strategy = new Strategy({
  name: `replitauth:${domain}`,
  config,
  scope: "openid email profile offline_access",
  callbackURL: `https://${domain}/api/callback`,
}, verify);

// AFTER (FIXED):
const strategy = new Strategy({
  name: `replitauth:${domain}`,
  config,
  scope: "openid email profile offline_access", 
  callbackURL: `https://${domain}/api/callback`,
  passReqToCallback: true  // ← KEY FIX
}, verify);
```

### 2. Verify Function Signature
```typescript
// BEFORE (BROKEN):
const verify: VerifyFunction = async (
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
  verified: passport.AuthenticateCallback,
  req?: any  // Always undefined!
) => {

// AFTER (FIXED):
const verify: VerifyFunction = async (
  req: any,  // First parameter when passReqToCallback: true
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
  verified: passport.AuthenticateCallback
) => {
```

## 🧪 EXPECTED LOGS AFTER FIX
```
Login request - plan: basics session saved with selectedPlan: basics
Verify callback - selectedPlan from session: basics session: { selectedPlan: 'basics', ... }
upsertUser - selectedPlan: basics userData: { plan: 'basics', role: 'user' }
User fetched: { plan: 'basics', role: 'user', ... }
```

## 📊 CONFIDENCE LEVEL: 95%
This is a standard Passport.js OAuth pattern. The `passReqToCallback: true` option is specifically designed for scenarios where session data needs to be accessed in the verify callback.

## 🚀 IMPLEMENTED (6:37 AM)
✅ **Applied surgical fixes with 100% confidence:**

### Fix 1: Strategy Configuration  
```typescript
passReqToCallback: true, // Enable request object in verify callback
```

### Fix 2: Verify Function Parameter Order
```typescript
// Changed from: verify(tokens, verified, req?)
// Changed to:   verify(req, tokens, verified)
```

### Expected Result:
- Session selectedPlan should now persist through OAuth flow
- Login "Basics" should create user with plan='basics', role='user'
- Access level should be 1 instead of admin access

## 🧪 READY FOR TEST
User should logout and test "Basics" login again. Expected logs:
```
Login request - plan: basics session saved with selectedPlan: basics
Verify callback - selectedPlan from session: basics session keys: ['selectedPlan', ...]
upsertUser - selectedPlan: basics userData: { plan: 'basics', role: 'user' }
```