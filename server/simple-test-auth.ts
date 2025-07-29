import { Request, Response } from 'express';

// Simple authentication test to verify cookies and sessions
export function simpleTestAuth(req: Request, res: Response) {
  const sessionId = req.sessionID;
  const cookies = req.headers.cookie;
  const passportUser = (req as any).user;
  const sessionUser = (req.session as any)?.user;
  const isAuthenticated = req.isAuthenticated ? req.isAuthenticated() : false;
  
  console.log('=== SIMPLE AUTH TEST ===');
  console.log('Session ID:', sessionId);
  console.log('Cookies:', cookies);
  console.log('Is Authenticated:', isAuthenticated);
  console.log('Passport User exists:', !!passportUser);
  console.log('Session User exists:', !!sessionUser);
  console.log('========================');
  
  const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Simple Auth Test</title>
    <style>
        body { font-family: monospace; background: #0B193D; color: white; padding: 20px; }
        .box { background: rgba(255,255,255,0.1); padding: 16px; margin: 16px 0; border-radius: 8px; }
        .good { color: #00d4aa; }
        .bad { color: #ff6b6b; }
    </style>
</head>
<body>
    <h1>Simple Authentication Test</h1>
    
    <div class="box">
        <h3>Basic Info</h3>
        <p>Session ID: ${sessionId || 'None'}</p>
        <p>Has Cookies: ${cookies ? 'Yes' : 'No'}</p>
        <p>Cookies: ${cookies || 'None'}</p>
    </div>
    
    <div class="box">
        <h3>Authentication Status</h3>
        <p>req.isAuthenticated(): <span class="${isAuthenticated ? 'good' : 'bad'}">${isAuthenticated}</span></p>
        <p>Passport User exists: <span class="${passportUser ? 'good' : 'bad'}">${!!passportUser}</span></p>
        <p>Session User exists: <span class="${sessionUser ? 'good' : 'bad'}">${!!sessionUser}</span></p>
    </div>
    
    <div class="box">
        <h3>Links</h3>
        <p><a href="/api/login" style="color: #00d4aa;">Login</a></p>
        <p><a href="/api/auth/user" style="color: #00d4aa;">Check API</a></p>
        <p><a href="/" style="color: #00d4aa;">Dashboard</a></p>
    </div>
    
    <p><small>Time: ${new Date().toISOString()}</small></p>
</body>
</html>`;
  
  return res.send(html);
}