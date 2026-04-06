import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  type Auth,
  type User as FirebaseUser,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isConfigured = !!firebaseConfig.apiKey && !!firebaseConfig.projectId;

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

if (isConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
} else {
  console.warn('Firebase not configured. Set VITE_FIREBASE_* env vars in .env');
}

const googleProvider = new GoogleAuthProvider();

export const authService = {
  async signUp(email: string, password: string) {
    if (!auth) throw new Error('Firebase not configured');
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    return credential.user;
  },

  async signIn(email: string, password: string) {
    if (!auth) throw new Error('Firebase not configured');
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return credential.user;
  },

  async signInWithGoogle() {
    if (!auth) throw new Error('Firebase not configured');
    const credential = await signInWithPopup(auth, googleProvider);
    return credential.user;
  },

  async signOut() {
    if (!auth) return;
    await signOut(auth);
  },

  async getIdToken(): Promise<string | null> {
    if (!auth) return null;
    const user = auth.currentUser;
    if (!user) return null;
    return user.getIdToken();
  },

  onAuthStateChange(callback: (user: FirebaseUser | null) => void) {
    if (!auth) {
      // Firebase not configured — immediately signal "no user"
      setTimeout(() => callback(null), 0);
      return () => {};
    }
    return onAuthStateChanged(auth, callback);
  },
};

export { auth, isConfigured };
