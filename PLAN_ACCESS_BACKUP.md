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

### Changes Made (July 28, 2025 - 5:46 AM):
- Modified `client/src/pages/landing.tsx` to pass plan parameters in login URLs
- Updated `server/replitAuth.ts` to capture and store selected plan in session
- Enhanced `server/storage.ts` upsertUser to handle plan selection
- Added admin login button alongside regular plan selection
- Created test endpoint `/api/test/plan-access` to verify plan assignment

### Testing Phase:
- Landing page now has plan-specific login buttons
- Admin login option available in header
- Server captures plan selection and stores in user record
- Next: Test each plan selection individually

### Rollback Instructions:
If implementation fails, use Replit's rollback feature to return to this checkpoint where all core functionality is working properly.