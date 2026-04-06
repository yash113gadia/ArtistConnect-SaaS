import { Router, Request, Response } from 'express';

const router = Router();

// Test route
router.get('/test', (req: Request, res: Response) => {
  res.json({ message: 'Review routes working' });
});

export default router;
