import { Request, Response } from 'express';

// Test route to debug authentication issues
export function testAnalyticsAuth(req: Request, res: Response) {
  // Check both session and passport user
  const sessionUser = (req.session as any)?.user;
  const passportUser = (req as any).user;
  const session = req.session;
  
  // Try to get database user if passport user exists
  const getDatabaseUser = async () => {
    if (passportUser && passportUser.claims) {
      try {
        const { storage } = await import('./storage');
        return await storage.getUserByExternalId(passportUser.claims.sub);
      } catch (error) {
        console.error('Error fetching database user:', error);
        return null;
      }
    }
    return null;
  };
  
  getDatabaseUser().then(dbUser => {
  
  return res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>Analytics Authentication Test</title>
    <style>
        body { font-family: monospace; background: #0B193D; color: white; padding: 20px; }
        .debug-section { background: rgba(255,255,255,0.1); padding: 16px; margin: 16px 0; border-radius: 8px; }
        .success { color: #00d4aa; }
        .error { color: #ff6b6b; }
        .warning { color: #ffa500; }
    </style>
</head>
<body>
    <h1>ArbiBoard Analytics Authentication Debug</h1>
    
    <div class="debug-section">
        <h3>Session Status</h3>
        <p><strong>Session exists:</strong> ${session ? '✅ YES' : '❌ NO'}</p>
        <p><strong>Session ID:</strong> ${session?.id || 'N/A'}</p>
        <p><strong>Session keys:</strong> ${session ? Object.keys(session).join(', ') : 'N/A'}</p>
    </div>
    
    <div class="debug-section">
        <h3>Session User Authentication</h3>
        <p><strong>Session User exists:</strong> ${sessionUser ? '✅ YES' : '❌ NO'}</p>
        ${sessionUser ? `
        <p><strong>Email:</strong> ${sessionUser.email}</p>
        <p><strong>Plan:</strong> ${sessionUser.plan}</p>
        <p><strong>Role:</strong> ${sessionUser.role}</p>
        <p><strong>External ID:</strong> ${sessionUser.externalId}</p>
        ` : '<p class="error">No session user data found</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Passport User Authentication</h3>
        <p><strong>Passport User exists:</strong> ${passportUser ? '✅ YES' : '❌ NO'}</p>
        ${passportUser ? `
        <p><strong>Has Claims:</strong> ${passportUser.claims ? '✅ YES' : '❌ NO'}</p>
        ${passportUser.claims ? `
        <p><strong>External ID:</strong> ${passportUser.claims.sub}</p>
        <p><strong>Email:</strong> ${passportUser.claims.email}</p>
        ` : ''}
        ` : '<p class="error">No passport user data found</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Database User</h3>
        <p><strong>Database User exists:</strong> ${dbUser ? '✅ YES' : '❌ NO'}</p>
        ${dbUser ? `
        <p><strong>Email:</strong> ${dbUser.email}</p>
        <p><strong>Plan:</strong> ${dbUser.plan}</p>
        <p><strong>Role:</strong> ${dbUser.role}</p>
        <p><strong>External ID:</strong> ${dbUser.externalId}</p>
        ` : '<p class="error">No database user found</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Access Level Calculation</h3>
        ${dbUser ? `
        <p><strong>Role:</strong> ${dbUser.role} ${dbUser.role === 'admin' ? '(Admin Level: 999)' : ''}</p>
        <p><strong>Plan:</strong> ${dbUser.plan} ${
          dbUser.plan === 'premium' ? '(Level: 3)' :
          dbUser.plan === 'standard' ? '(Level: 2)' :
          dbUser.plan === 'basics' ? '(Level: 1)' :
          '(Level: 0)'
        }</p>
        <p><strong>Final Access Level:</strong> ${dbUser.role === 'admin' ? 999 : 
          dbUser.plan === 'premium' ? 3 : 
          dbUser.plan === 'standard' ? 2 : 
          dbUser.plan === 'basics' ? 1 : 0}</p>
        ` : '<p class="error">Cannot calculate - no database user data</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Analytics Access Check</h3>
        ${dbUser ? `
        <p><strong>Can access Analytics:</strong> ${
          dbUser.role === 'admin' || dbUser.plan === 'premium' || dbUser.plan === 'standard' 
          ? '<span class="success">✅ YES</span>' 
          : '<span class="error">❌ NO (requires Standard or higher)</span>'
        }</p>
        <p><strong>Can access Admin Analytics:</strong> ${
          dbUser.role === 'admin' 
          ? '<span class="success">✅ YES</span>' 
          : '<span class="error">❌ NO (requires Admin role)</span>'
        }</p>
        ` : '<p class="error">Cannot check - no database user data</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Test Links</h3>
        <p><a href="/analytics-server" style="color: #00d4aa;">Test User Analytics</a></p>
        <p><a href="/admin-analytics-server" style="color: #00d4aa;">Test Admin Analytics</a></p>
        <p><a href="/test-analytics-auth-secure" style="color: #00d4aa;">Test Auth (Secure Version)</a></p>
        <p><a href="/api/auth/user" style="color: #00d4aa;">Check API User Endpoint</a></p>
        <p><a href="/api/login" style="color: #00d4aa;">Login Again</a></p>
        <p><a href="/" style="color: #00d4aa;">Return to Dashboard</a></p>
    </div>
    
    <div class="debug-section">
        <h3>Authentication Summary</h3>
        <p><strong>Session Method:</strong> ${sessionUser ? 'Available' : 'Not Available'}</p>
        <p><strong>Passport Method:</strong> ${passportUser ? 'Available' : 'Not Available'}</p>
        <p><strong>Database Method:</strong> ${dbUser ? 'Available' : 'Not Available'}</p>
        <p><strong>Authentication Status:</strong> ${passportUser && dbUser ? '<span class="success">✅ WORKING</span>' : '<span class="error">❌ NOT WORKING</span>'}</p>
        <p><strong>Recommended Action:</strong> ${!passportUser ? 'Login Required - Click "Login Again" above' : !dbUser ? 'Database Issue - User not found' : 'Use Database User'}</p>
    </div>
    
    <div class="debug-section">
        <h3>Timestamp</h3>
        <p>${new Date().toISOString()}</p>
    </div>
</body>
</html>`);
  }).catch(error => {
    console.error('Test Analytics Auth - Error:', error);
    return res.status(500).send('<h1>Error in authentication test</h1>');
  });
}