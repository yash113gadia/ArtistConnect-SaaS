import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDatabase } from './config/database';
import { apiLimiter } from './middleware/rateLimit';

import authRoutes from './routes/auth';
import projectRoutes from './routes/projects';
import pipelineRoutes from './routes/pipeline';
import editorRoutes from './routes/editor';
import assetRoutes from './routes/assets';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(morgan('dev'));
app.use('/api', apiLimiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/pipeline', pipelineRoutes);
app.use('/api/editor', editorRoutes);
app.use('/api/assets', assetRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
async function start() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Qlaa backend running on port ${PORT}`);
  });
}

start().catch(console.error);
