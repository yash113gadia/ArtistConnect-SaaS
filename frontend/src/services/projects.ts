import api from './api';
import type { Project, Platform } from '../types';

export const projectsService = {
  async list(): Promise<Project[]> {
    const res = await api.get('/api/projects');
    return res.data.data;
  },

  async get(id: string): Promise<Project> {
    const res = await api.get(`/api/projects/${id}`);
    return res.data.data;
  },

  async create(data: { title: string; topic: string; platform: Platform }): Promise<Project> {
    const res = await api.post('/api/projects', data);
    return res.data.data;
  },

  async update(id: string, data: Partial<Project>): Promise<Project> {
    const res = await api.patch(`/api/projects/${id}`, data);
    return res.data.data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/api/projects/${id}`);
  },

  // Pipeline
  async generateScript(id: string): Promise<Project> {
    const res = await api.post(`/api/pipeline/${id}/generate-script`);
    return res.data.data;
  },

  async generateImages(id: string): Promise<Project> {
    const res = await api.post(`/api/pipeline/${id}/generate-images`);
    return res.data.data;
  },

  async generateVideos(id: string): Promise<Project> {
    const res = await api.post(`/api/pipeline/${id}/generate-videos`);
    return res.data.data;
  },

  async generateVoiceover(id: string, voiceId?: string): Promise<Project> {
    const res = await api.post(`/api/pipeline/${id}/generate-voiceover`, { voiceId });
    return res.data.data;
  },

  async quickGenerate(id: string, voiceId?: string): Promise<Project> {
    const res = await api.post(`/api/pipeline/${id}/quick-generate`, { voiceId });
    return res.data.data;
  },

  async exportVideo(id: string, data: { clips: unknown[]; captions?: unknown[]; musicVolume?: number }): Promise<string> {
    const res = await api.post(`/api/editor/${id}/export`, data);
    return res.data.data.exportUrl;
  },

  subscribeToProgress(id: string, onMessage: (data: { step: string; progress: number; message: string; error?: string }) => void): () => void {
    const eventSource = new EventSource(`/api/pipeline/${id}/status`);
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessage(data);
    };
    return () => eventSource.close();
  },
};
