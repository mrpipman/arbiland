import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Shield, Key, RefreshCw, AlertTriangle, CheckCircle, X } from 'lucide-react';
import TwoFactorSetup from './TwoFactorSetup';

interface TwoFactorStatus {
  enabled: boolean;
  lastVerifiedAt: string | null;
  backupCodesRemaining: number;
}

export default function TwoFactorSettings() {
  const [status, setStatus] = useState<TwoFactorStatus>({ enabled: false, lastVerifiedAt: null, backupCodesRemaining: 0 });
  const [showSetup, setShowSetup] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [disableCode, setDisableCode] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDisabling, setIsDisabling] = useState(false);
  const [newBackupCodes, setNewBackupCodes] = useState<string[]>([]);
  const [showNewCodes, setShowNewCodes] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    try {
      const response = await fetch('/api/auth/2fa/status', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setStatus(data);
      }
    } catch (error) {
      console.error('Failed to load 2FA status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const disableTwoFactor = async () => {
    if (disableCode.length !== 6) {
      toast({
        title: "Invalid code",
        description: "Please enter a 6-digit verification code",
        variant: "destructive"
      });
      return;
    }

    setIsDisabling(true);
    try {
      const response = await fetch('/api/auth/2fa/disable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password: 'dummy', token: disableCode })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }

      setStatus({ enabled: false, lastVerifiedAt: null, backupCodesRemaining: 0 });
      setShowDisable(false);
      setDisableCode('');
      toast({
        title: "2FA Disabled",
        description: "Two-factor authentication has been disabled"
      });
    } catch (error) {
      toast({
        title: "Failed to disable 2FA",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive"
      });
    } finally {
      setIsDisabling(false);
    }
  };

  const regenerateBackupCodes = async () => {
    const verificationCode = prompt("Enter your current 2FA code to regenerate backup codes:");
    if (!verificationCode || verificationCode.length !== 6) {
      return;
    }

    try {
      const response = await fetch('/api/auth/2fa/regenerate-backup-codes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ token: verificationCode })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }

      const data = await response.json();
      setNewBackupCodes(data.backupCodes);
      setShowNewCodes(true);
      setStatus(prev => ({ ...prev, backupCodesRemaining: 10 }));
      toast({
        title: "Backup codes regenerated",
        description: "New backup codes have been generated"
      });
    } catch (error) {
      toast({
        title: "Failed to regenerate codes",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive"
      });
    }
  };

  const downloadBackupCodes = () => {
    const codesText = newBackupCodes.join('\n');
    const blob = new Blob([`ArbiBoard 2FA Backup Codes\n\n${codesText}\n\nStore these codes securely. Each can only be used once.`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'arbiboard-backup-codes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
        <CardContent className="text-center py-8">
          <div className="text-gray-400">Loading 2FA settings...</div>
        </CardContent>
      </Card>
    );
  }

  if (showSetup) {
    return (
      <TwoFactorSetup 
        onComplete={() => {
          setShowSetup(false);
          loadStatus();
        }} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-6 h-6 text-[#00d4aa]" />
              <div>
                <CardTitle className="text-white">Two-Factor Authentication</CardTitle>
                <p className="text-gray-400 text-sm mt-1">Protect your account with an additional security layer</p>
              </div>
            </div>
            <Badge 
              variant={status.enabled ? "default" : "secondary"}
              className={status.enabled ? "bg-[#00d4aa] text-white" : "bg-gray-600 text-gray-300"}
            >
              {status.enabled ? "Enabled" : "Disabled"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!status.enabled ? (
            <div className="space-y-4">
              <Alert className="bg-amber-500/10 border-amber-500/20">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <AlertDescription className="text-amber-100">
                  Your account is not protected by two-factor authentication. Enable 2FA to secure your trading activities.
                </AlertDescription>
              </Alert>
              
              <Button 
                onClick={() => setShowSetup(true)}
                className="w-full bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white"
              >
                Enable Two-Factor Authentication
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <Alert className="bg-green-500/10 border-green-500/20">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <AlertDescription className="text-green-100">
                  Your account is protected with two-factor authentication.
                  {status.lastVerifiedAt && (
                    <span className="block text-sm mt-1 text-green-200">
                      Last verified: {new Date(status.lastVerifiedAt).toLocaleString()}
                    </span>
                  )}
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Backup Codes</Label>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-white/10 text-white">
                      {status.backupCodesRemaining} remaining
                    </Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={regenerateBackupCodes}
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      <RefreshCw className="w-4 h-4 mr-1" />
                      Regenerate
                    </Button>
                  </div>
                </div>
              </div>

              <Separator className="bg-white/10" />

              <div className="space-y-4">
                <h4 className="text-white font-medium">Danger Zone</h4>
                {!showDisable ? (
                  <Button
                    variant="outline"
                    onClick={() => setShowDisable(true)}
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                  >
                    Disable Two-Factor Authentication
                  </Button>
                ) : (
                  <div className="space-y-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <h5 className="text-white font-medium">Disable 2FA</h5>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setShowDisable(false);
                          setDisableCode('');
                        }}
                        className="text-gray-400 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-red-200 text-sm">
                      Enter your current 2FA code to disable two-factor authentication. This will make your account less secure.
                    </p>
                    <div className="flex space-x-2">
                      <Input
                        value={disableCode}
                        onChange={(e) => setDisableCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="Enter 6-digit code"
                        maxLength={6}
                        className="bg-white/5 border-white/10 text-white"
                      />
                      <Button
                        onClick={disableTwoFactor}
                        disabled={isDisabling || disableCode.length !== 6}
                        variant="destructive"
                      >
                        {isDisabling ? 'Disabling...' : 'Disable'}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {showNewCodes && newBackupCodes.length > 0 && (
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Key className="w-6 h-6 text-[#00d4aa]" />
              <CardTitle className="text-white">New Backup Codes</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="bg-amber-500/10 border-amber-500/20">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <AlertDescription className="text-amber-100">
                Save these new backup codes immediately. Your old codes are no longer valid.
              </AlertDescription>
            </Alert>

            <div className="bg-gray-900 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                {newBackupCodes.map((code, index) => (
                  <Badge key={index} variant="secondary" className="bg-white/10 text-white font-mono">
                    {code}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex space-x-3">
              <Button
                onClick={downloadBackupCodes}
                variant="outline"
                className="flex-1 border-white/20 text-white hover:bg-white/10"
              >
                Download Codes
              </Button>
              <Button
                onClick={() => {
                  setShowNewCodes(false);
                  setNewBackupCodes([]);
                }}
                className="flex-1 bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white"
              >
                I've Saved Them
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}