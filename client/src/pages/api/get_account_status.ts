import type { Request, Response } from 'express';
import { storage } from '../../../../server/storage';

interface BookmakerBalance {
  bookmakerSlug: string;
  bookmakerName: string;
  balance: number;
  currency: string;
  lastUpdated: Date;
  status: 'active' | 'suspended' | 'restricted' | 'closed';
  availableBalance?: number;
  pendingWithdrawals?: number;
  bonusBalance?: number;
}

// Mock function to fetch balance from external bookmaker APIs
async function fetchBookmakerBalance(
  bookmakerSlug: string,
  credentials: { username: string; password: string; apiKey?: string }
): Promise<BookmakerBalance> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1500));
  
  // Mock different balance scenarios
  const mockBalances = {
    'bet365': { min: 50, max: 2000, currency: 'USD' },
    'william-hill': { min: 25, max: 1500, currency: 'USD' },
    'pinnacle': { min: 100, max: 5000, currency: 'USD' },
  };
  
  const balanceConfig = mockBalances[bookmakerSlug as keyof typeof mockBalances] || 
    { min: 10, max: 1000, currency: 'USD' };
  
  const balance = Math.random() * (balanceConfig.max - balanceConfig.min) + balanceConfig.min;
  const availableBalance = balance * (0.8 + Math.random() * 0.2); // 80-100% available
  const pendingWithdrawals = Math.random() > 0.7 ? Math.random() * 100 : 0;
  const bonusBalance = Math.random() > 0.6 ? Math.random() * 50 : 0;
  
  const statuses = ['active', 'active', 'active', 'restricted', 'suspended']; // Mostly active
  const status = statuses[Math.floor(Math.random() * statuses.length)] as BookmakerBalance['status'];
  
  return {
    bookmakerSlug,
    bookmakerName: bookmakerSlug.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' '),
    balance: Math.round(balance * 100) / 100,
    currency: balanceConfig.currency,
    lastUpdated: new Date(),
    status,
    availableBalance: Math.round(availableBalance * 100) / 100,
    pendingWithdrawals: Math.round(pendingWithdrawals * 100) / 100,
    bonusBalance: Math.round(bonusBalance * 100) / 100,
  };
}

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const userId = req.query.user_id as string;
    
    if (!userId) {
      return res.status(400).json({ error: 'user_id parameter is required' });
    }

    const userIdNum = parseInt(userId);
    if (isNaN(userIdNum)) {
      return res.status(400).json({ error: 'Invalid user_id format' });
    }

    // Check if user exists
    const user = await storage.getUserById(userIdNum);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get user's stored bookmaker credentials (in a real app, this would be encrypted)
    // For now, we'll simulate by getting all active bookmakers
    const bookmakers = await storage.getAllBookmakers();
    const activeBookmakers = bookmakers.filter(b => b.isActive);

    const bookmakerBalances: BookmakerBalance[] = [];
    const errors: { bookmaker: string; error: string }[] = [];

    // Fetch balances from each bookmaker
    // In a real implementation, you'd decrypt stored credentials
    for (const bookmaker of activeBookmakers) {
      try {
        // Mock credentials (in reality, these would be securely stored and encrypted)
        const mockCredentials = {
          username: `user_${userId}`,
          password: 'encrypted_password',
          apiKey: 'encrypted_api_key',
        };

        const balance = await fetchBookmakerBalance(bookmaker.slug, mockCredentials);
        bookmakerBalances.push(balance);
      } catch (error: any) {
        errors.push({
          bookmaker: bookmaker.name,
          error: error.message || 'Failed to fetch balance',
        });
      }
    }

    // Calculate summary statistics
    const totalBalance = bookmakerBalances.reduce((sum, b) => sum + b.balance, 0);
    const totalAvailableBalance = bookmakerBalances.reduce((sum, b) => sum + (b.availableBalance || 0), 0);
    const totalPendingWithdrawals = bookmakerBalances.reduce((sum, b) => sum + (b.pendingWithdrawals || 0), 0);
    const totalBonusBalance = bookmakerBalances.reduce((sum, b) => sum + (b.bonusBalance || 0), 0);

    const activeAccounts = bookmakerBalances.filter(b => b.status === 'active').length;
    const restrictedAccounts = bookmakerBalances.filter(b => b.status === 'restricted').length;
    const suspendedAccounts = bookmakerBalances.filter(b => b.status === 'suspended').length;

    res.json({
      userId: userIdNum,
      username: user.username,
      lastUpdated: new Date(),
      summary: {
        totalBalance: Math.round(totalBalance * 100) / 100,
        totalAvailableBalance: Math.round(totalAvailableBalance * 100) / 100,
        totalPendingWithdrawals: Math.round(totalPendingWithdrawals * 100) / 100,
        totalBonusBalance: Math.round(totalBonusBalance * 100) / 100,
        currency: 'USD', // In a real app, this might be mixed currencies
        accountCounts: {
          total: bookmakerBalances.length,
          active: activeAccounts,
          restricted: restrictedAccounts,
          suspended: suspendedAccounts,
          closed: bookmakerBalances.filter(b => b.status === 'closed').length,
        },
      },
      bookmakerBalances,
      errors,
      recommendations: generateRecommendations(bookmakerBalances, totalBalance),
    });
  } catch (error: any) {
    console.error('Error fetching account status:', error);
    res.status(500).json({ error: 'Failed to fetch account status' });
  }
}

function generateRecommendations(balances: BookmakerBalance[], totalBalance: number): string[] {
  const recommendations: string[] = [];
  
  if (totalBalance < 100) {
    recommendations.push('Consider depositing more funds to take advantage of more arbitrage opportunities.');
  }
  
  const restrictedAccounts = balances.filter(b => b.status === 'restricted');
  if (restrictedAccounts.length > 0) {
    recommendations.push(`You have ${restrictedAccounts.length} restricted account(s). Consider contacting customer support.`);
  }
  
  const lowBalanceAccounts = balances.filter(b => b.balance < 50);
  if (lowBalanceAccounts.length > 0) {
    recommendations.push(`${lowBalanceAccounts.length} account(s) have low balances. Consider rebalancing funds.`);
  }
  
  const highBonusAccounts = balances.filter(b => (b.bonusBalance || 0) > b.balance * 0.2);
  if (highBonusAccounts.length > 0) {
    recommendations.push('Some accounts have significant bonus balances. Check wagering requirements.');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('Your account status looks good. Ready for arbitrage betting!');
  }
  
  return recommendations;
}