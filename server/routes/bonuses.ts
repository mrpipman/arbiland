
import { Router } from 'express';
import { BonusTracker } from '../services/bonusTracker';
import { requireAuth } from '../middleware/auth';

const router = Router();
const bonusTracker = new BonusTracker();

// Get available bonuses for user
router.get('/available', requireAuth, async (req, res) => {
  try {
    const userId = req.user.externalId;
    const bonuses = await bonusTracker.getPersonalizedBonuses(userId);
    
    res.json({
      success: true,
      data: bonuses,
      meta: {
        total: bonuses.length,
        recommended: bonuses.filter(b => b.isRecommended).length
      }
    });
  } catch (error) {
    console.error('Failed to fetch bonuses:', error);
    res.status(500).json({ error: 'Failed to fetch bonuses' });
  }
});

// Track bonus claim
router.post('/claim', requireAuth, async (req, res) => {
  try {
    const userId = req.user.externalId;
    const { bonusId, bookmakerId } = req.body;
    
    await bonusTracker.trackBonusClaim(userId, bonusId, bookmakerId);
    
    res.json({
      success: true,
      message: 'Bonus claim tracked successfully'
    });
  } catch (error) {
    console.error('Failed to track bonus claim:', error);
    res.status(500).json({ error: 'Failed to track bonus claim' });
  }
});

// Get user's claimed bonuses
router.get('/claimed', requireAuth, async (req, res) => {
  try {
    const userId = req.user.externalId;
    
    // Implementation for getting claimed bonuses
    res.json({
      success: true,
      data: [] // Placeholder
    });
  } catch (error) {
    console.error('Failed to fetch claimed bonuses:', error);
    res.status(500).json({ error: 'Failed to fetch claimed bonuses' });
  }
});

export default router;
