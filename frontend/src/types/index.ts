export type Platform = 'reels' | 'shorts';
export type ProjectStatus = 'draft' | 'scripted' | 'images_generated' | 'videos_generated' | 'audio_generated' | 'editing' | 'exported';
export type PipelineStep = 'script' | 'images' | 'videos' | 'voiceover' | 'music' | 'export';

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

export interface User {
  _id: string;
  firebaseUid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  plan: 'free' | 'pro' | 'business';
  creditsRemaining: number;
}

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

export interface PipelineProgress {
  projectId: string;
  step: PipelineStep;
  progress: number;
  message: string;
  error?: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: number;
  url: string;
  mood: string;
}

export interface VoiceOption {
  id: string;
  name: string;
  gender: 'male' | 'female';
  accent: string;
  previewUrl: string;
  provider: 'elevenlabs' | 'edge-tts';
}
