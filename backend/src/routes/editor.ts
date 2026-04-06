import { Router, Response } from 'express';
import { Project } from '../models/Project';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { assembleVideo } from '../services/video/assembler';
import { sendProgress } from './pipeline';

const router = Router();

// POST /api/editor/:id/export - Server-side FFmpeg export
router.post('/:id/export', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user!.mongoId });
    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found' });
      return;
    }

    const { clips, captions, musicVolume } = req.body;

    if (!clips || !Array.isArray(clips) || clips.length === 0) {
      res.status(400).json({ success: false, error: 'No clips provided for export' });
      return;
    }

    const pid = project._id.toString();
    sendProgress(pid, { step: 'export', progress: 5, message: 'Starting export...' });

    const exportUrl = await assembleVideo(
      {
        projectId: pid,
        clips,
        voiceoverUrl: project.voiceoverUrl,
        musicUrl: project.musicUrl,
        musicVolume: musicVolume ?? 0.3,
        resolution: { width: 1080, height: 1920 },
        captions,
      },
      (percent) => {
        sendProgress(pid, { step: 'export', progress: percent, message: `Exporting... ${percent}%` });
      }
    );

    project.exportUrl = exportUrl;
    project.status = 'exported';
    await project.save();

    sendProgress(pid, { step: 'export', progress: 100, message: 'Export complete!' });

    res.json({ success: true, data: { exportUrl } });
  } catch (error: any) {
    sendProgress(req.params.id, { step: 'export', progress: 0, message: 'Export failed', error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
