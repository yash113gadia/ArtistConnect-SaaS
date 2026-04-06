import { Request, Response, NextFunction } from 'express';
import { firebaseAuth, firebaseInitialized } from '../config/firebase-admin';
import { User } from '../models/User';

export interface AuthRequest extends Request {
  user?: {
    uid: string;
    email: string;
    mongoId: string;
  };
}

export async function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  if (!firebaseInitialized || !firebaseAuth) {
    res.status(503).json({ success: false, error: 'Firebase Auth not configured' });
    return;
  }

  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'No token provided' });
    return;
  }

  const token = authHeader.split('Bearer ')[1];

  try {
    const decodedToken = await firebaseAuth.verifyIdToken(token);
    const user = await User.findOne({ firebaseUid: decodedToken.uid });

    if (!user) {
      res.status(401).json({ success: false, error: 'User not found' });
      return;
    }

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      mongoId: user._id.toString(),
    };

    next();
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid token' });
  }
}
