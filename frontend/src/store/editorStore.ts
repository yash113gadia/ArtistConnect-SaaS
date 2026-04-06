import { create } from 'zustand';
import type { EditorClip, CaptionStyle } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface EditorState {
  clips: EditorClip[];
  selectedClipId: string | null;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  resolution: { width: number; height: number };
  zoom: number;

  addClip: (clip: Omit<EditorClip, 'id'>) => void;
  removeClip: (id: string) => void;
  updateClip: (id: string, updates: Partial<EditorClip>) => void;
  moveClip: (id: string, startTime: number, trackIndex: number) => void;
  selectClip: (id: string | null) => void;

  addCaption: (text: string, startTime: number, duration: number, style?: Partial<CaptionStyle>) => void;

  setCurrentTime: (time: number) => void;
  setPlaying: (playing: boolean) => void;
  setZoom: (zoom: number) => void;
  setDuration: (duration: number) => void;

  loadFromProject: (clips: EditorClip[], duration: number) => void;
  getExportData: () => { clips: EditorClip[]; duration: number; resolution: { width: number; height: number } };
  reset: () => void;
}

const defaultResolution = { width: 1080, height: 1920 };

export const useEditorStore = create<EditorState>((set, get) => ({
  clips: [],
  selectedClipId: null,
  currentTime: 0,
  duration: 30,
  isPlaying: false,
  resolution: defaultResolution,
  zoom: 1,

  addClip: (clipData) => {
    const clip: EditorClip = { ...clipData, id: uuidv4() };
    set((state) => {
      const newDuration = Math.max(state.duration, clip.startTime + clip.duration);
      return { clips: [...state.clips, clip], duration: newDuration };
    });
  },

  removeClip: (id) => {
    set((state) => ({
      clips: state.clips.filter((c) => c.id !== id),
      selectedClipId: state.selectedClipId === id ? null : state.selectedClipId,
    }));
  },

  updateClip: (id, updates) => {
    set((state) => ({
      clips: state.clips.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
  },

  moveClip: (id, startTime, trackIndex) => {
    set((state) => ({
      clips: state.clips.map((c) => (c.id === id ? { ...c, startTime, trackIndex } : c)),
    }));
  },

  selectClip: (id) => set({ selectedClipId: id }),

  addCaption: (text, startTime, duration, style) => {
    const clip: EditorClip = {
      id: uuidv4(),
      type: 'caption',
      assetUrl: '',
      startTime,
      duration,
      trackIndex: 2,
      position: { x: 540, y: 1600 },
      size: { width: 900, height: 100 },
      text,
      style: {
        fontSize: 48,
        fontFamily: 'Inter',
        color: '#ffffff',
        backgroundColor: 'rgba(0,0,0,0.7)',
        textAlign: 'center',
        bold: true,
        italic: false,
        ...style,
      },
    };
    set((state) => ({ clips: [...state.clips, clip] }));
  },

  setCurrentTime: (time) => set({ currentTime: time }),
  setPlaying: (playing) => set({ isPlaying: playing }),
  setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(5, zoom)) }),
  setDuration: (duration) => set({ duration }),

  loadFromProject: (clips, duration) => {
    set({ clips, duration, currentTime: 0, isPlaying: false, selectedClipId: null });
  },

  getExportData: () => {
    const state = get();
    return { clips: state.clips, duration: state.duration, resolution: state.resolution };
  },

  reset: () => {
    set({
      clips: [],
      selectedClipId: null,
      currentTime: 0,
      duration: 30,
      isPlaying: false,
      zoom: 1,
    });
  },
}));
