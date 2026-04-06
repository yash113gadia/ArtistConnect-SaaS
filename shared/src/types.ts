// ============ User ============
export interface User {
  _id: string;
  firebaseUid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  plan: 'free' | 'pro' | 'business';
  creditsRemaining: number;
  createdAt: string;
  updatedAt: string;
}

// ============ Project ============
export type Platform = 'reels' | 'shorts';
export type ProjectStatus = 'draft' | 'scripted' | 'images_generated' | 'videos_generated' | 'audio_generated' | 'editing' | 'exported';

export interface Scene {
  index: number;
  narration: string;
  imagePrompt: string;
  imageUrl?: string;
  videoUrl?: string;
  duration?: number;
}

export interface ProjectScript {
  title: string;
  hook: string;
  scenes: Scene[];
  cta: string;
}

export interface Project {
  _id: string;
  userId: string;
  title: string;
  topic: string;
  platform: Platform;
  status: ProjectStatus;
  script?: ProjectScript;
  voiceId?: string;
  musicTrackId?: string;
  voiceoverUrl?: string;
  musicUrl?: string;
  exportUrl?: string;
  thumbnailUrl?: string;
  editorState?: EditorState;
  createdAt: string;
  updatedAt: string;
}

// ============ Asset ============
export type AssetType = 'image' | 'video' | 'audio' | 'voiceover' | 'music' | 'export';

export interface Asset {
  _id: string;
  projectId: string;
  userId: string;
  type: AssetType;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

// ============ Editor ============
export interface EditorClip {
  id: string;
  type: 'video' | 'image' | 'audio' | 'voiceover' | 'caption';
  assetUrl: string;
  startTime: number;
  duration: number;
  trackIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  text?: string;
  style?: CaptionStyle;
}

export interface CaptionStyle {
  fontSize: number;
  fontFamily: string;
  color: string;
  backgroundColor?: string;
  textAlign: 'left' | 'center' | 'right';
  bold: boolean;
  italic: boolean;
}

export interface EditorState {
  clips: EditorClip[];
  duration: number;
  resolution: { width: number; height: number };
}

// ============ Pipeline ============
export type PipelineStep = 'script' | 'images' | 'videos' | 'voiceover' | 'music' | 'export';

export interface PipelineProgress {
  projectId: string;
  step: PipelineStep;
  progress: number; // 0-100
  message: string;
  error?: string;
}

// ============ Music Library ============
export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: number;
  url: string;
  mood: string;
}

// ============ Voice Options ============
export interface VoiceOption {
  id: string;
  name: string;
  gender: 'male' | 'female';
  accent: string;
  previewUrl: string;
  provider: 'elevenlabs' | 'edge-tts';
}

// ============ API Responses ============
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ============ Subscription ============
export interface Subscription {
  _id: string;
  userId: string;
  plan: 'free' | 'pro' | 'business';
  status: 'active' | 'cancelled' | 'expired';
  creditsPerMonth: number;
  creditsUsed: number;
  currentPeriodStart: string;
  currentPeriodEnd: string;
}
