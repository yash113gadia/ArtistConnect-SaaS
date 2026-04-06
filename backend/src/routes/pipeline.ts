import { Router, Response } from 'express';
import { Project } from '../models/Project';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { pipelineLimiter } from '../middleware/rateLimit';
import { generateScript } from '../services/ai/scriptGenerator';
import { generateImages } from '../services/ai/imageGenerator';
import { generateVideos } from '../services/ai/videoGenerator';
import { generateVoiceover } from '../services/ai/voiceGenerator';

const router = Router();

// Map to track SSE connections per project
const sseClients = new Map<string, Response[]>();

export function sendProgress(projectId: string, data: { step: string; progress: number; message: string; error?: string }) {
  const clients = sseClients.get(projectId) || [];
  for (const client of clients) {
    client.write(`data: ${JSON.stringify(data)}\n\n`);
  }
}

// GET /api/pipeline/:id/status - SSE progress stream
router.get('/:id/status', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  const projectId = req.params.id;

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });

  const clients = sseClients.get(projectId) || [];
  clients.push(res);
  sseClients.set(projectId, clients);

  req.on('close', () => {
    const remaining = (sseClients.get(projectId) || []).filter((c) => c !== res);
    if (remaining.length === 0) {
      sseClients.delete(projectId);
    } else {
      sseClients.set(projectId, remaining);
    }
  });
});

// POST /api/pipeline/:id/generate-script
router.post('/:id/generate-script', authMiddleware, pipelineLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user!.mongoId });
    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found' });
      return;
    }

    sendProgress(project._id.toString(), { step: 'script', progress: 10, message: 'Generating script...' });

    const script = await generateScript(project.topic, project.platform);

    project.script = script;
    project.title = script.title;
    project.status = 'scripted';
    await project.save();

    sendProgress(project._id.toString(), { step: 'script', progress: 100, message: 'Script generated!' });

    res.json({ success: true, data: project });
  } catch (error: any) {
    sendProgress(req.params.id, { step: 'script', progress: 0, message: 'Failed', error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/pipeline/:id/generate-images
router.post('/:id/generate-images', authMiddleware, pipelineLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user!.mongoId });
    if (!project || !project.script) {
      res.status(404).json({ success: false, error: 'Project not found or no script' });
      return;
    }

    sendProgress(project._id.toString(), { step: 'images', progress: 5, message: 'Starting image generation...' });

    const scenes = project.script.scenes;
    const updatedScenes = await generateImages(
      scenes,
      project._id.toString(),
      (progress, message) => sendProgress(project._id.toString(), { step: 'images', progress, message })
    );

    project.script.scenes = updatedScenes;
    project.status = 'images_generated';
    project.thumbnailUrl = updatedScenes[0]?.imageUrl;
    await project.save();

    sendProgress(project._id.toString(), { step: 'images', progress: 100, message: 'All images generated!' });

    res.json({ success: true, data: project });
  } catch (error: any) {
    sendProgress(req.params.id, { step: 'images', progress: 0, message: 'Failed', error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/pipeline/:id/generate-videos
router.post('/:id/generate-videos', authMiddleware, pipelineLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user!.mongoId });
    if (!project || !project.script) {
      res.status(404).json({ success: false, error: 'Project not found or no script' });
      return;
    }

    sendProgress(project._id.toString(), { step: 'videos', progress: 5, message: 'Starting video generation...' });

    const scenes = project.script.scenes;
    const updatedScenes = await generateVideos(
      scenes,
      project._id.toString(),
      (progress, message) => sendProgress(project._id.toString(), { step: 'videos', progress, message })
    );

    project.script.scenes = updatedScenes;
    project.status = 'videos_generated';
    await project.save();

    sendProgress(project._id.toString(), { step: 'videos', progress: 100, message: 'All videos generated!' });

    res.json({ success: true, data: project });
  } catch (error: any) {
    sendProgress(req.params.id, { step: 'videos', progress: 0, message: 'Failed', error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/pipeline/:id/generate-voiceover
router.post('/:id/generate-voiceover', authMiddleware, pipelineLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user!.mongoId });
    if (!project || !project.script) {
      res.status(404).json({ success: false, error: 'Project not found or no script' });
      return;
    }

    const { voiceId } = req.body;

    sendProgress(project._id.toString(), { step: 'voiceover', progress: 10, message: 'Generating voiceover...' });

    const narrationText = project.script.scenes.map((s) => s.narration).join(' ');
    const voiceoverUrl = await generateVoiceover(narrationText, voiceId || 'default', project._id.toString());

    project.voiceId = voiceId;
    project.voiceoverUrl = voiceoverUrl;
    project.status = 'audio_generated';
    await project.save();

    sendProgress(project._id.toString(), { step: 'voiceover', progress: 100, message: 'Voiceover generated!' });

    res.json({ success: true, data: project });
  } catch (error: any) {
    sendProgress(req.params.id, { step: 'voiceover', progress: 0, message: 'Failed', error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/pipeline/:id/quick-generate - Full auto pipeline
router.post('/:id/quick-generate', authMiddleware, pipelineLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user!.mongoId });
    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found' });
      return;
    }

    const pid = project._id.toString();
    const progress = (step: string, pct: number, msg: string) => sendProgress(pid, { step, progress: pct, message: msg });

    // Step 1: Script
    progress('script', 5, 'Generating script...');
    const script = await generateScript(project.topic, project.platform);
    project.script = script;
    project.title = script.title;
    project.status = 'scripted';
    await project.save();
    progress('script', 100, 'Script done!');

    // Step 2: Images
    progress('images', 5, 'Generating images...');
    const scenesWithImages = await generateImages(
      project.script!.scenes,
      pid,
      (pct, msg) => progress('images', pct, msg)
    );
    project.script!.scenes = scenesWithImages;
    project.status = 'images_generated';
    project.thumbnailUrl = scenesWithImages[0]?.imageUrl;
    await project.save();
    progress('images', 100, 'Images done!');

    // Step 3: Videos
    progress('videos', 5, 'Generating video clips...');
    const scenesWithVideos = await generateVideos(
      project.script!.scenes,
      pid,
      (pct, msg) => progress('videos', pct, msg)
    );
    project.script!.scenes = scenesWithVideos;
    project.status = 'videos_generated';
    await project.save();
    progress('videos', 100, 'Videos done!');

    // Step 4: Voiceover
    progress('voiceover', 10, 'Generating voiceover...');
    const narration = project.script!.scenes.map((s) => s.narration).join(' ');
    const voiceoverUrl = await generateVoiceover(narration, req.body.voiceId || 'default', pid);
    project.voiceoverUrl = voiceoverUrl;
    project.status = 'audio_generated';
    await project.save();
    progress('voiceover', 100, 'Voiceover done!');

    res.json({ success: true, data: project });
  } catch (error: any) {
    sendProgress(req.params.id, { step: 'pipeline', progress: 0, message: 'Pipeline failed', error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
