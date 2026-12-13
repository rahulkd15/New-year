import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as fbSignOut,
  type User,
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '@/lib/firebase';
import { fetchProfile, touchLastLogin, type UserProfile } from './userService';

/**
 * loading          – Firebase has not reported the auth state yet
 * signedOut        – no user
 * needsOnboarding  – Google user exists but has no Firestore profile
 * ready            – signed in with a profile
 * error            – profile lookup failed (offline etc.); user can retry
 */
export type AuthStatus = 'loading' | 'signedOut' | 'needsOnboarding' | 'ready' | 'error';

interface AuthValue {
  status: AuthStatus;
  user: User | null;
  profile: UserProfile | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  /** Re-open the profile load after an error. */
  retry: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>(isFirebaseConfigured ? 'loading' : 'signedOut');
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [attempt, setAttempt] = useState(0);
  const touchedFor = useRef<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) {
        setProfile(null);
        setStatus('signedOut');
        touchedFor.current = null;
      } else {
        setStatus('loading');
        setAttempt((n) => n + 1);
      }
    });
  }, []);

  // Load the profile whenever the signed-in user changes (or a retry is requested).
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      try {
        const p = await fetchProfile(user.uid);
        if (cancelled) return;
        if (!p) {
          setProfile(null);
          setStatus('needsOnboarding');
          return;
        }
        setProfile(p);
        setStatus('ready');
        if (touchedFor.current !== user.uid) {
          touchedFor.current = user.uid;
          touchLastLogin(user.uid).catch(() => undefined); // non-critical
        }
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, attempt]);

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string }).code;
      // Some in-app browsers and phones block popups; fall back to a full-page redirect.
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      throw err;
    }
  }, []);

  const signOut = useCallback(async () => {
    await fbSignOut(auth);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!user) return;
    const p = await fetchProfile(user.uid);
    setProfile(p);
    setStatus(p ? 'ready' : 'needsOnboarding');
  }, [user]);

  const retry = useCallback(() => {
    setStatus('loading');
    setAttempt((n) => n + 1);
  }, []);

  const value = useMemo<AuthValue>(
    () => ({ status, user, profile, signInWithGoogle, signOut, refreshProfile, retry }),
    [status, user, profile, signInWithGoogle, signOut, refreshProfile, retry],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

