
import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { useBookmakerPicker } from '../hooks/useBookmakerPicker';
import { useAuth } from '../hooks/useAuth';
import { Loader2, CheckCircle, AlertTriangle } from 'lucide-react';

interface PlaceBetButtonProps {
  eventId: string;
  market: string;
  selection: string;
  odds: number;
  stake: number;
  disabled?: boolean;
  onBetPlaced?: (result: any) => void;
}

export function PlaceBetButton({
  eventId,
  market,
  selection,
  odds,
  stake,
  disabled,
  onBetPlaced
}: PlaceBetButtonProps) {
  const { user } = useAuth();
  const { selectedBookmaker, fetchNextBookmaker, loading: pickerLoading } = useBookmakerPicker();
  const [placing, setPlacing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handlePlaceBet = async () => {
    if (!user) return;
    
    setPlacing(true);
    
    try {
      // Get optimal bookmaker if not selected
      const bookmakerId = selectedBookmaker || await fetchNextBookmaker();
      
      if (!bookmakerId) {
        throw new Error('No bookmaker available');
      }
      
      const response = await fetch('/api/bet/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.id}`
        },
        body: JSON.stringify({
          eventId,
          market,
          selection,
          odds,
          stake,
          bookmakerId
        })
      });
      
      const betResult = await response.json();
      
      if (betResult.requiresConfirmation) {
        setShowConfirmation(true);
        return;
      }
      
      if (betResult.requiresOTP) {
        // Handle device verification
        // Implementation depends on your OTP flow
        alert('Device verification required. Check your email for OTP.');
        return;
      }
      
      setResult(betResult);
      onBetPlaced?.(betResult);
      
    } catch (error) {
      setResult({
        success: false,
        message: error.message || 'Failed to place bet'
      });
    } finally {
      setPlacing(false);
    }
  };

  const handleConfirmBet = async () => {
    try {
      await fetch('/api/supervision/confirm', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user?.id}`
        }
      });
      
      setShowConfirmation(false);
      handlePlaceBet();
    } catch (error) {
      console.error('Failed to confirm bet:', error);
    }
  };

  const potentialProfit = (odds - 1) * stake;

  return (
    <>
      <div className="space-y-2">
        <Button
          onClick={handlePlaceBet}
          disabled={disabled || placing || pickerLoading || !user}
          className="w-full"
          size="lg"
        >
          {placing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Placing Bet...
            </>
          ) : (
            `Place Bet - ${potentialProfit.toFixed(2)} Profit`
          )}
        </Button>
        
        {selectedBookmaker && (
          <div className="text-xs text-gray-500 text-center">
            Via {selectedBookmaker}
          </div>
        )}
        
        {result && (
          <div className={`p-3 rounded-lg ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className="flex items-center space-x-2">
              {result.success ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-red-600" />
              )}
              <span className={`text-sm ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                {result.message}
              </span>
            </div>
            
            {result.success && result.betId && (
              <div className="mt-2 text-xs text-gray-600">
                Bet ID: {result.betId}
                <br />
                Execution Time: {result.executionTime}ms
              </div>
            )}
          </div>
        )}
      </div>

      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Your Bet</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p>You've reached a checkpoint. Please confirm your next bet to continue automated trading.</p>
            
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span>Selection:</span>
                <span className="font-medium">{selection}</span>
              </div>
              <div className="flex justify-between">
                <span>Odds:</span>
                <span className="font-medium">{odds}</span>
              </div>
              <div className="flex justify-between">
                <span>Stake:</span>
                <span className="font-medium">${stake}</span>
              </div>
              <div className="flex justify-between">
                <span>Potential Profit:</span>
                <span className="font-medium text-green-600">${potentialProfit.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button onClick={handleConfirmBet} className="flex-1">
                Confirm Bet
              </Button>
              <Button variant="outline" onClick={() => setShowConfirmation(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
