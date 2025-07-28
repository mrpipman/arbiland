# 🚨 CRITICAL BACKUP INSTRUCTIONS - July 28, 2025

## Current Working State (Pre-4-Tier Access Implementation)

**Date**: July 28, 2025 5:20 AM  
**Status**: STABLE AND FUNCTIONAL  
**Server**: Running on port 5000 without issues  
**Database**: PostgreSQL with complete affiliate schema  

### How to Restore if 4-Tier Access Implementation Fails:

#### Option 1: Replit Built-in Rollback (Recommended)
1. Go to Replit's version history panel
2. Find checkpoint created around July 28, 2025 5:20 AM
3. Click "Rollback to this version"
4. Restart the application workflow

#### Option 2: Manual File Restoration
If Replit rollback is unavailable, manually restore these critical files:

**Core Files to Backup/Restore:**
- `client/src/hooks/useAuth.ts` (Simple auth hook)
- `client/src/hooks/usePaidAccess.ts` (Access control)
- `client/src/App.tsx` (Main routing)
- `client/src/pages/landing.tsx` (Landing page)
- `server/routes.ts` (API endpoints)
- `shared/schema.ts` (Database schema)

#### Option 3: Database State Restoration
If database gets corrupted during access system implementation:

```sql
-- Verify users table has required columns
SELECT column_name FROM information_schema.columns 
WHERE table_name = 'users' 
AND column_name IN ('plan', 'role', 'subscription_status', 'referral_code');

-- If columns are missing, restore with:
ALTER TABLE users ADD COLUMN IF NOT EXISTS plan text DEFAULT 'free';
ALTER TABLE users ADD COLUMN IF NOT EXISTS role text DEFAULT 'user';
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_status text DEFAULT 'trial';
```

### Verification Commands (To Confirm Working State):
```bash
# Server health check
curl -s http://localhost:5000/api/admin/affiliate-metrics | jq '.totalRevenue'
# Should return: 127500

# Authentication check  
curl -s http://localhost:5000/api/auth/user
# Should return: 401 (expected for unauthenticated)
```

### Emergency Contact Information:
- If complete system failure occurs, document the exact error
- Note the specific step where failure occurred
- Provide full error logs and stack traces

---

**⚠️ IMPORTANT**: Do not proceed with 4-tier access implementation without confirming this backup strategy is understood and accessible.