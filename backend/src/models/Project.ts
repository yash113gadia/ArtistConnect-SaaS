import mongoose, { Schema, Document } from 'mongoose';

const sceneSchema = new Schema(
  {
    index: { type: Number, required: true },
    narration: { type: String, required: true },
    imagePrompt: { type: String, required: true },
    imageUrl: { type: String },
    videoUrl: { type: String },
    duration: { type: Number },
  },
  { _id: false }
);

const scriptSchema = new Schema(
  {
    title: { type: String, required: true },
    hook: { type: String, required: true },
    scenes: [sceneSchema],
    cta: { type: String, required: true },
  },
  { _id: false }
);

export interface IProject extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  topic: string;
  platform: 'reels' | 'shorts';
  status: string;
  script?: {
    title: string;
    hook: string;
    scenes: {
      index: number;
      narration: string;
      imagePrompt: string;
      imageUrl?: string;
      videoUrl?: string;
      duration?: number;
    }[];
    cta: string;
  };
  voiceId?: string;
  musicTrackId?: string;
  voiceoverUrl?: string;
  musicUrl?: string;
  exportUrl?: string;
  thumbnailUrl?: string;
  editorState?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    topic: { type: String, required: true },
    platform: { type: String, enum: ['reels', 'shorts'], required: true },
    status: {
      type: String,
      enum: ['draft', 'scripted', 'images_generated', 'videos_generated', 'audio_generated', 'editing', 'exported'],
      default: 'draft',
    },
    script: { type: scriptSchema },
    voiceId: { type: String },
    musicTrackId: { type: String },
    voiceoverUrl: { type: String },
    musicUrl: { type: String },
    exportUrl: { type: String },
    thumbnailUrl: { type: String },
    editorState: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Project = mongoose.model<IProject>('Project', projectSchema);
