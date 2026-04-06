import { Router, Response } from 'express';
import { User } from '../models/User';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { firebaseAuth, firebaseInitialized } from '../config/firebase-admin';

const router = Router();

// POST /api/auth/register - Create user after Firebase signup
router.post('/register', async (req: AuthRequest, res: Response): Promise<void> => {
  if (!firebaseInitialized || !firebaseAuth) {
    res.status(503).json({ success: false, error: 'Firebase Auth not configured' });
    return;
  }

  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'No token provided' });
    return;
  }

  try {
    const token = authHeader.split('Bearer ')[1];
    const decodedToken = await firebaseAuth.verifyIdToken(token);

    const existing = await User.findOne({ firebaseUid: decodedToken.uid });
    if (existing) {
      res.json({ success: true, data: existing });
      return;
    }

    const { displayName } = req.body;

    const user = await User.create({
      firebaseUid: decodedToken.uid,
      email: decodedToken.email,
      displayName: displayName || decodedToken.name || decodedToken.email?.split('@')[0] || 'User',
      photoURL: decodedToken.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName || 'User')}&background=8b5cf6&color=fff`,
      plan: 'free',
      creditsRemaining: 3,
    });

    res.status(201).json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/auth/me - Get current user profile
router.get('/me', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user!.mongoId);
    if (!user) {
      res.status(404).json({ success: false, error: 'User not found' });
      return;
    }
    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/auth/me - Update profile
router.patch('/me', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const allowedUpdates = ['displayName', 'photoURL'];
    const updates: Record<string, unknown> = {};

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const user = await User.findByIdAndUpdate(req.user!.mongoId, updates, { new: true });
    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
