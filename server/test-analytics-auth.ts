import { Request, Response } from 'express';

// Test route to debug authentication issues
export function testAnalyticsAuth(req: Request, res: Response) {
  const user = (req.session as any)?.user;
  const session = req.session;
  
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
        <h3>User Authentication</h3>
        <p><strong>User exists:</strong> ${user ? '✅ YES' : '❌ NO'}</p>
        ${user ? `
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Plan:</strong> ${user.plan}</p>
        <p><strong>Role:</strong> ${user.role}</p>
        <p><strong>External ID:</strong> ${user.externalId}</p>
        ` : '<p class="error">No user data found in session</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Access Level Calculation</h3>
        ${user ? `
        <p><strong>Role:</strong> ${user.role} ${user.role === 'admin' ? '(Admin Level: 999)' : ''}</p>
        <p><strong>Plan:</strong> ${user.plan} ${
          user.plan === 'premium' ? '(Level: 3)' :
          user.plan === 'standard' ? '(Level: 2)' :
          user.plan === 'basics' ? '(Level: 1)' :
          '(Level: 0)'
        }</p>
        <p><strong>Final Access Level:</strong> ${user.role === 'admin' ? 999 : 
          user.plan === 'premium' ? 3 : 
          user.plan === 'standard' ? 2 : 
          user.plan === 'basics' ? 1 : 0}</p>
        ` : '<p class="error">Cannot calculate - no user data</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Analytics Access Check</h3>
        ${user ? `
        <p><strong>Can access Analytics:</strong> ${
          user.role === 'admin' || user.plan === 'premium' || user.plan === 'standard' 
          ? '<span class="success">✅ YES</span>' 
          : '<span class="error">❌ NO (requires Standard or higher)</span>'
        }</p>
        <p><strong>Can access Admin Analytics:</strong> ${
          user.role === 'admin' 
          ? '<span class="success">✅ YES</span>' 
          : '<span class="error">❌ NO (requires Admin role)</span>'
        }</p>
        ` : '<p class="error">Cannot check - no user data</p>'}
    </div>
    
    <div class="debug-section">
        <h3>Test Links</h3>
        <p><a href="/analytics-server" style="color: #00d4aa;">Test User Analytics</a></p>
        <p><a href="/admin-analytics-server" style="color: #00d4aa;">Test Admin Analytics</a></p>
        <p><a href="/api/auth/user" style="color: #00d4aa;">Check API User Endpoint</a></p>
        <p><a href="/api/login" style="color: #00d4aa;">Login Again</a></p>
        <p><a href="/" style="color: #00d4aa;">Return to Dashboard</a></p>
    </div>
    
    <div class="debug-section">
        <h3>Timestamp</h3>
        <p>${new Date().toISOString()}</p>
    </div>
</body>
</html>`);
}