
import { Router } from 'express';
import { betExecutor } from '../services/betExecutor';
import { betRouter } from '../services/betRouter';
import { sessionSimulator } from '../services/sessionSimulator';
import { supervisionMiddleware } from '../middleware/supervision';
import { deviceCheckMiddleware } from '../middleware/deviceCheck';
import { cooldownMiddleware } from '../middleware/cooldown';
import { dailyLimitMiddleware } from '../middleware/dailyLimit';
import { lossProfileMiddleware } from '../middleware/lossProfile';

const router = Router();

// Apply all middleware to betting routes
router.use('/bet/*', async (req, res, next) => {
  await deviceCheckMiddleware.handle(req, res, next);
});

router.use('/bet/*', async (req, res, next) => {
  await cooldownMiddleware.handle(req, res, next);
});

router.use('/bet/*', async (req, res, next) => {
  await dailyLimitMiddleware.handle(req, res, next);
});

router.use('/bet/*', async (req, res, next) => {
  await lossProfileMiddleware.handle(req, res, next);
});

router.use('/bet/*', async (req, res, next) => {
  await supervisionMiddleware.handle(req, res, next);
});

// Execute a bet
router.post('/bet/execute', async (req, res) => {
  try {
    const { eventId, market, selection, odds, stake, bookmakerId } = req.body;
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const result = await betExecutor.executeBet({
      userId,
      eventId,
      market,
      selection,
      odds,
      stake,
      bookmakerId
    });
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Bet execution failed', details: error instanceof Error ? error.message : 'Unknown error' });
  }
});

// Get next recommended bookmaker
router.get('/bet-router/next', async (req, res) => {
  try {
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const bookmakerId = await betRouter.getNextBookmaker(userId);
    res.json({ bookmakerId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get next bookmaker' });
  }
});

// Get bookmaker options with scoring
router.get('/bet-router/options', async (req, res) => {
  try {
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    // This would fetch scored bookmaker options
    // Implementation depends on betRouter internals
    res.json({ message: 'Bookmaker options endpoint' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get bookmaker options' });
  }
});

// Get user schedule
router.get('/user-schedule', async (req, res) => {
  try {
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    const timezone = req.query.timezone as string || 'UTC';
    
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const schedule = await sessionSimulator.generateUserSchedule(userId, timezone);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate schedule' });
  }
});

// Confirm user action (for supervision)
router.post('/supervision/confirm', async (req, res) => {
  try {
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const confirmed = await supervisionMiddleware.confirmUserAction(userId);
    res.json({ confirmed });
  } catch (error) {
    res.status(500).json({ error: 'Failed to confirm action' });
  }
});

// Pause auto trading
router.post('/supervision/pause', async (req, res) => {
  try {
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    await supervisionMiddleware.pauseAutoTrading(userId);
    res.json({ paused: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to pause trading' });
  }
});

// Verify device OTP
router.post('/auth/verify-device', async (req, res) => {
  try {
    const { otp, deviceFingerprint } = req.body;
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const verified = await deviceCheckMiddleware.verifyDeviceOTP(userId, otp, deviceFingerprint);
    res.json({ verified });
  } catch (error) {
    res.status(500).json({ error: 'Device verification failed' });
  }
});

// Get betting status
router.get('/status', async (req, res) => {
  try {
    const userId = (req as any).user?.id || (req as any).user?.claims?.sub;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const status = await betExecutor.getBettingStatus(userId);
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get betting status' });
  }
});

export { router as betExecutorRoutes };
