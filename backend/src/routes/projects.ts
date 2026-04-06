import { Router, Response } from 'express';
import { Project } from '../models/Project';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/projects - List user's projects
router.get('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const projects = await Project.find({ userId: req.user!.mongoId })
      .sort({ updatedAt: -1 })
      .lean();
    res.json({ success: true, data: projects });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/projects - Create new project
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, topic, platform } = req.body;

    if (!title || !topic || !platform) {
      res.status(400).json({ success: false, error: 'title, topic, and platform are required' });
      return;
    }

    const project = await Project.create({
      userId: req.user!.mongoId,
      title,
      topic,
      platform,
      status: 'draft',
    });

    res.status(201).json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/projects/:id - Get single project
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      userId: req.user!.mongoId,
    });

    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found' });
      return;
    }

    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/projects/:id - Update project
router.patch('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const allowedUpdates = ['title', 'topic', 'platform', 'status', 'script', 'voiceId', 'musicTrackId', 'editorState'];
    const updates: Record<string, unknown> = {};

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, userId: req.user!.mongoId },
      updates,
      { new: true }
    );

    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found' });
      return;
    }

    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/projects/:id
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      userId: req.user!.mongoId,
    });

    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found' });
      return;
    }

    res.json({ success: true, message: 'Project deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
