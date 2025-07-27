import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Shield, Smartphone, Key, Download, CheckCircle, AlertTriangle, Copy } from 'lucide-react';

interface TwoFactorSetupProps {
  onComplete?: () => void;
}

export default function TwoFactorSetup({ onComplete }: TwoFactorSetupProps) {
  const [step, setStep] = useState<'setup' | 'verify' | 'backup' | 'complete'>('setup');
  const [qrCode, setQrCode] = useState<string>('');
  const [secret, setSecret] = useState<string>('');
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const { toast } = useToast();

  const setupTwoFactor = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/auth/2fa/setup', {
        method: 'POST',
        credentials: 'include'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to setup 2FA');
      }

      const data = await response.json();
      setQrCode(data.qrCode);
      setSecret(data.secret);
      setBackupCodes(data.backupCodes);
      setStep('verify');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to setup 2FA');
    } finally {
      setIsLoading(false);
    }
  };

  const verifySetup = async () => {
    if (verificationCode.length !== 6) {
      setError('Please enter a 6-digit verification code');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/2fa/verify-setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ token: verificationCode })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Invalid verification code');
      }

      setStep('backup');
      toast({
        title: "2FA Enabled",
        description: "Two-factor authentication has been successfully enabled"
      });
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadBackupCodes = () => {
    const codesText = backupCodes.join('\n');
    const blob = new Blob([`ArbiBoard 2FA Backup Codes\n\n${codesText}\n\nStore these codes securely. Each can only be used once.`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'arbiboard-backup-codes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied",
        description: "Secret copied to clipboard"
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Could not copy to clipboard",
        variant: "destructive"
      });
    }
  };

  const completeSetup = () => {
    setStep('complete');
    onComplete?.();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {step === 'setup' && (
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Shield className="w-6 h-6 text-[#00d4aa]" />
              <div>
                <CardTitle className="text-white">Enable Two-Factor Authentication</CardTitle>
                <p className="text-gray-400 text-sm mt-1">Add an extra layer of security to your account</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert className="bg-blue-500/10 border-blue-500/20">
              <AlertTriangle className="h-4 w-4 text-blue-400" />
              <AlertDescription className="text-blue-100">
                You'll need an authenticator app like Google Authenticator, Authy, or 1Password to continue.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#00d4aa]/20 rounded-full flex items-center justify-center">
                  <span className="text-[#00d4aa] font-semibold">1</span>
                </div>
                <div>
                  <p className="text-white font-medium">Install an authenticator app</p>
                  <p className="text-gray-400 text-sm">Download from your app store if you don't have one</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#00d4aa]/20 rounded-full flex items-center justify-center">
                  <span className="text-[#00d4aa] font-semibold">2</span>
                </div>
                <div>
                  <p className="text-white font-medium">Scan QR code or enter secret manually</p>
                  <p className="text-gray-400 text-sm">This will link your account to the app</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#00d4aa]/20 rounded-full flex items-center justify-center">
                  <span className="text-[#00d4aa] font-semibold">3</span>
                </div>
                <div>
                  <p className="text-white font-medium">Enter verification code</p>
                  <p className="text-gray-400 text-sm">Confirm setup with a 6-digit code from your app</p>
                </div>
              </div>
            </div>

            <Button 
              onClick={setupTwoFactor}
              disabled={isLoading}
              className="w-full bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white"
            >
              {isLoading ? 'Setting up...' : 'Begin Setup'}
            </Button>

            {error && (
              <Alert className="bg-red-500/10 border-red-500/20">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <AlertDescription className="text-red-100">{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {step === 'verify' && (
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Smartphone className="w-6 h-6 text-[#00d4aa]" />
              <div>
                <CardTitle className="text-white">Scan QR Code</CardTitle>
                <p className="text-gray-400 text-sm mt-1">Use your authenticator app to scan this code</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <div className="bg-white p-4 rounded-lg flex justify-center">
                  <img src={qrCode} alt="2FA QR Code" className="max-w-full h-auto" />
                </div>
                
                <Separator className="bg-white/10" />
                
                <div className="space-y-2">
                  <Label className="text-white">Can't scan? Enter this code manually:</Label>
                  <div className="flex items-center space-x-2">
                    <Input 
                      value={secret} 
                      readOnly 
                      className="bg-white/5 border-white/10 text-white font-mono text-sm"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(secret)}
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="verification" className="text-white">
                    Enter 6-digit code from your app
                  </Label>
                  <Input
                    id="verification"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    className="bg-white/5 border-white/10 text-white text-center text-lg font-mono"
                    maxLength={6}
                  />
                </div>

                <Button
                  onClick={verifySetup}
                  disabled={isLoading || verificationCode.length !== 6}
                  className="w-full bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white"
                >
                  {isLoading ? 'Verifying...' : 'Verify & Enable'}
                </Button>

                {error && (
                  <Alert className="bg-red-500/10 border-red-500/20">
                    <AlertTriangle className="h-4 w-4 text-red-400" />
                    <AlertDescription className="text-red-100">{error}</AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 'backup' && (
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Key className="w-6 h-6 text-[#00d4aa]" />
              <div>
                <CardTitle className="text-white">Save Your Backup Codes</CardTitle>
                <p className="text-gray-400 text-sm mt-1">Store these codes safely - you'll need them if you lose access to your authenticator</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert className="bg-amber-500/10 border-amber-500/20">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <AlertDescription className="text-amber-100">
                <strong>Important:</strong> Each backup code can only be used once. Store them securely and don't share them with anyone.
              </AlertDescription>
            </Alert>

            <div className="bg-gray-900 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                {backupCodes.map((code, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-white/10 text-white font-mono">
                      {code}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex space-x-3">
              <Button
                onClick={downloadBackupCodes}
                variant="outline"
                className="flex-1 border-white/20 text-white hover:bg-white/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Codes
              </Button>
              <Button
                onClick={completeSetup}
                className="flex-1 bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white"
              >
                I've Saved My Codes
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 'complete' && (
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardContent className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-[#00d4aa] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">2FA Successfully Enabled!</h3>
            <p className="text-gray-400 mb-6">Your account is now protected with two-factor authentication</p>
            <Button 
              onClick={onComplete}
              className="bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white"
            >
              Continue to Security Settings
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}