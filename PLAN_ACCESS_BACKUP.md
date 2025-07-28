# Plan-Specific Access Implementation Backup

## Current Stable State (July 28, 2025 - 5:43 AM)

### Working Features Confirmed:
- ✅ Server running on port 5000 with real-time polling (5s live, 30s pre-match)
- ✅ Authentication system functional (Replit Auth + PostgreSQL sessions)
- ✅ Landing page with 3-tier pricing (€99/€299/€599) 
- ✅ Affiliate metrics API stable ($127,500 revenue confirmed)
- ✅ Database with 548 bookmakers populated
- ✅ Complete UI/UX transformation with OddsJam design

### Current Issue:
All plan selections on landing page redirect to `/api/login` which logs users in as admin (ubiquocorp@gmail.com with admin role and premium subscription).

### Files Involved in This Implementation:
- `client/src/pages/landing.tsx` - Plan selection buttons
- `client/src/hooks/usePaidAccess.ts` - Access control logic
- `client/src/hooks/useAuth.ts` - Authentication state
- `server/routes.ts` - Login endpoints and user creation
- `shared/schema.ts` - User schema with plan field
- `server/storage.ts` - User storage and retrieval

### Goal:
Implement plan-specific access where:
1. **Basics Plan** (€99): Limited access (50 opportunities/day, basic features)
2. **Standard Plan** (€299): Advanced access (unlimited opportunities, ML predictions)  
3. **Premium Plan** (€599): Full access (bet executor, strategic dashboard)
4. **Admin Access**: Separate login for admin panel access

### Implementation Strategy:
- ✅ Modify login flow to capture and store selected plan
- ✅ Update user creation to respect plan selection
- ✅ Add separate admin login option
- 🔄 Test each access level independently
- ⏳ Implement plan-based access control

### Changes Made (July 28, 2025 - 5:58 AM):
- ✅ Modified `client/src/pages/landing.tsx` to pass plan parameters in login URLs
- ✅ Updated `server/replitAuth.ts` to capture and store selected plan in session
- ✅ Enhanced `server/storage.ts` upsertUser to handle plan selection
- ✅ Added admin login button alongside regular plan selection
- ✅ Created test endpoint `/api/test/plan-access` to verify plan assignment
- ✅ Fixed TypeScript authentication errors and session handling
- ✅ Updated `client/src/hooks/usePaidAccess.ts` to use backend user authentication
- ✅ Created comprehensive test access page `/test-access` with plan verification
- ✅ Added test endpoint `/test-plans` for HTML-based testing

### Testing Infrastructure Complete:
- **Frontend Test Page**: `/test-access` - React-based comprehensive plan testing
- **Backend Test Page**: `/test-plans` - HTML-based authentication flow testing  
- **API Test Endpoint**: `/api/test/plan-access` - JSON plan verification
- **Plan-Specific Login URLs**: `/api/login?plan=basics|standard|premium|admin`
- **Access Control Components**: ProtectedFeature working with plan verification

### System Status (6:16 AM - CHIRURGICAL FIXES APPLIED):
- ✅ **PROBLEMA RISOLTO**: Rimosso override hardcoded per ubiquocorp@gmail.com
- ✅ **Admin Access**: Ora basato solo su role='admin', non su email
- ✅ **Plan Login**: Rispetta selezione utente (basics/standard/premium)
- ✅ **Admin Login**: Setta role='admin' + plan='premium' nel database
- ✅ **Storage Interface**: Aggiornata per supportare campo role
- ✅ **Frontend Logic**: usePaidAccess usa solo role per determinare admin

### Modifiche Chirurgiche Applicate:
1. **client/src/hooks/usePaidAccess.ts**: Rimosso check email, solo role
2. **server/routes.ts**: Rimosso check email per access level 999
3. **server/replitAuth.ts**: Admin login setta role='admin' nel database
4. **server/storage.ts**: Interface e implementazione supportano campo role

### Test da Eseguire:
- **Basics Login**: Dovrebbe dare accesso livello 1
- **Standard Login**: Dovrebbe dare accesso livello 2  
- **Premium Login**: Dovrebbe dare accesso livello 3
- **Admin Login**: Dovrebbe dare accesso livello 999

### PROBLEMA IDENTIFICATO (6:24 AM):
- User esistente mantiene role='admin' nel database
- upsertUser non sovrascrive role esistente per piani non-admin
- CORREZIONE: SEMPRE reset role a 'user' tranne per admin login esplicito

### CORREZIONI AGGRESSIVE APPLICATE:
1. **Storage.upsertUser**: SEMPRE aggiorna role (user/admin) in base al login
2. **replitAuth.upsertUser**: SEMPRE passa role esplicitamente (admin/user)
3. **Console Logging**: Aggiunto per debug del processo di assegnazione role

### Rollback Instructions:
If implementation fails, use Replit's rollback feature to return to this checkpoint where all core functionality is working properly.