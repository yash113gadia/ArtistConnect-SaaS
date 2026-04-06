import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { getMusicLibrary } from '../services/ai/musicGenerator';
import { getAvailableVoices } from '../services/ai/voiceGenerator';

const router = Router();

// GET /api/assets/music - List available music tracks
router.get('/music', authMiddleware, async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const tracks = getMusicLibrary();
    res.json({ success: true, data: tracks });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/assets/voices - List available voice options
router.get('/voices', authMiddleware, async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const voices = await getAvailableVoices();
    res.json({ success: true, data: voices });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
