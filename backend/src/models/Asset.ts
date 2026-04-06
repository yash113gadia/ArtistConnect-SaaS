import mongoose, { Schema, Document } from 'mongoose';

export interface IAsset extends Document {
  projectId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  type: 'image' | 'video' | 'audio' | 'voiceover' | 'music' | 'export';
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

const assetSchema = new Schema<IAsset>(
  {
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['image', 'video', 'audio', 'voiceover', 'music', 'export'],
      required: true,
    },
    url: { type: String, required: true },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Asset = mongoose.model<IAsset>('Asset', assetSchema);
