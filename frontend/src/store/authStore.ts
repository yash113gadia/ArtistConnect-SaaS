import { create } from 'zustand';
import { authService } from '../services/firebase';
import api from '../services/api';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  setUser: (user: User | null) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  signUp: async (email, password, displayName) => {
    set({ isLoading: true, error: null });
    try {
      const firebaseUser = await authService.signUp(email, password);
      const token = await firebaseUser.getIdToken();

      const res = await api.post('/api/auth/register', { displayName }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      set({ user: res.data.data, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Sign up failed', isLoading: false });
      throw error;
    }
  },

  signIn: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      await authService.signIn(email, password);
      // The onAuthStateChange listener will handle setting the user
    } catch (error: any) {
      set({ error: error.message || 'Sign in failed', isLoading: false });
      throw error;
    }
  },

  signInWithGoogle: async () => {
    set({ isLoading: true, error: null });
    try {
      const firebaseUser = await authService.signInWithGoogle();
      const token = await firebaseUser.getIdToken();

      const res = await api.post('/api/auth/register', {
        displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0],
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      set({ user: res.data.data, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Google sign in failed', isLoading: false });
      throw error;
    }
  },

  signOut: async () => {
    await authService.signOut();
    set({ user: null, isAuthenticated: false });
  },

  setUser: (user) => {
    set({ user, isAuthenticated: !!user, isLoading: false });
  },

  clearError: () => set({ error: null }),
}));

// Listen for auth state changes
authService.onAuthStateChange(async (firebaseUser) => {
  if (firebaseUser) {
    try {
      const res = await api.get('/api/auth/me');
      useAuthStore.getState().setUser(res.data.data);
    } catch {
      // User might not be registered yet (first-time Google sign-in handles this in signInWithGoogle)
      useAuthStore.setState({ isLoading: false });
    }
  } else {
    useAuthStore.getState().setUser(null);
  }
});
