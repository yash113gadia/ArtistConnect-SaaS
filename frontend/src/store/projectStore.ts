import { create } from 'zustand';
import { projectsService } from '../services/projects';
import type { Project, Platform, PipelineStep } from '../types';

interface PipelineState {
  step: PipelineStep | null;
  progress: number;
  message: string;
  error: string | null;
}

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  isLoading: boolean;
  error: string | null;
  pipeline: PipelineState;

  fetchProjects: () => Promise<void>;
  fetchProject: (id: string) => Promise<void>;
  createProject: (data: { title: string; topic: string; platform: Platform }) => Promise<Project>;
  updateProject: (id: string, data: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;

  generateScript: (id: string) => Promise<void>;
  generateImages: (id: string) => Promise<void>;
  generateVideos: (id: string) => Promise<void>;
  generateVoiceover: (id: string, voiceId?: string) => Promise<void>;
  quickGenerate: (id: string, voiceId?: string) => Promise<void>;

  setPipelineProgress: (data: { step: PipelineStep; progress: number; message: string; error?: string }) => void;
  clearError: () => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  currentProject: null,
  isLoading: false,
  error: null,
  pipeline: { step: null, progress: 0, message: '', error: null },

  fetchProjects: async () => {
    set({ isLoading: true, error: null });
    try {
      const projects = await projectsService.list();
      set({ projects, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchProject: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const project = await projectsService.get(id);
      set({ currentProject: project, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  createProject: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const project = await projectsService.create(data);
      set((state) => ({
        projects: [project, ...state.projects],
        currentProject: project,
        isLoading: false,
      }));
      return project;
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  updateProject: async (id, data) => {
    try {
      const project = await projectsService.update(id, data);
      set((state) => ({
        currentProject: state.currentProject?._id === id ? project : state.currentProject,
        projects: state.projects.map((p) => (p._id === id ? project : p)),
      }));
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  deleteProject: async (id) => {
    try {
      await projectsService.remove(id);
      set((state) => ({
        projects: state.projects.filter((p) => p._id !== id),
        currentProject: state.currentProject?._id === id ? null : state.currentProject,
      }));
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  generateScript: async (id) => {
    set({ pipeline: { step: 'script', progress: 0, message: 'Starting...', error: null } });
    try {
      const project = await projectsService.generateScript(id);
      set({ currentProject: project, pipeline: { step: 'script', progress: 100, message: 'Done!', error: null } });
    } catch (error: any) {
      set((state) => ({ pipeline: { ...state.pipeline, error: error.message } }));
    }
  },

  generateImages: async (id) => {
    set({ pipeline: { step: 'images', progress: 0, message: 'Starting...', error: null } });
    try {
      const project = await projectsService.generateImages(id);
      set({ currentProject: project, pipeline: { step: 'images', progress: 100, message: 'Done!', error: null } });
    } catch (error: any) {
      set((state) => ({ pipeline: { ...state.pipeline, error: error.message } }));
    }
  },

  generateVideos: async (id) => {
    set({ pipeline: { step: 'videos', progress: 0, message: 'Starting...', error: null } });
    try {
      const project = await projectsService.generateVideos(id);
      set({ currentProject: project, pipeline: { step: 'videos', progress: 100, message: 'Done!', error: null } });
    } catch (error: any) {
      set((state) => ({ pipeline: { ...state.pipeline, error: error.message } }));
    }
  },

  generateVoiceover: async (id, voiceId) => {
    set({ pipeline: { step: 'voiceover', progress: 0, message: 'Starting...', error: null } });
    try {
      const project = await projectsService.generateVoiceover(id, voiceId);
      set({ currentProject: project, pipeline: { step: 'voiceover', progress: 100, message: 'Done!', error: null } });
    } catch (error: any) {
      set((state) => ({ pipeline: { ...state.pipeline, error: error.message } }));
    }
  },

  quickGenerate: async (id, voiceId) => {
    set({ pipeline: { step: 'script', progress: 0, message: 'Starting quick generation...', error: null } });
    try {
      const project = await projectsService.quickGenerate(id, voiceId);
      set({ currentProject: project, pipeline: { step: 'voiceover', progress: 100, message: 'All done!', error: null } });
    } catch (error: any) {
      set((state) => ({ pipeline: { ...state.pipeline, error: error.message } }));
    }
  },

  setPipelineProgress: (data) => {
    set({ pipeline: { ...data, error: data.error || null } });
  },

  clearError: () => set({ error: null, pipeline: { step: null, progress: 0, message: '', error: null } }),
}));
