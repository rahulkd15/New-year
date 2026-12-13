import { doc, getDoc, serverTimestamp, setDoc, updateDoc, type Timestamp } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from '@/lib/firebase';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
  lastLoginAt: Timestamp | null;
}

export const DISPLAY_NAME_MAX = 60;

/** Returns trimmed name or an error string. Mirrors the Firestore rule (1–60 chars). */
export function validateDisplayName(raw: string): { ok: true; value: string } | { ok: false; error: string } {
  const value = raw.replace(/\s+/g, ' ').trim();
  if (value.length < 2) return { ok: false, error: 'Use at least 2 characters.' };
  if (value.length > DISPLAY_NAME_MAX) return { ok: false, error: `Keep it under ${DISPLAY_NAME_MAX} characters.` };
  if (/[<>]/.test(value)) return { ok: false, error: 'Names cannot contain < or >.' };
  return { ok: true, value };
}

export async function fetchProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

export async function createProfile(user: User, displayName: string): Promise<void> {
  if (!user.email) throw new Error('Your Google account has no email address.');
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    email: user.email,
    displayName,
    photoURL: user.photoURL ?? null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  });
}

export async function touchLastLogin(uid: string): Promise<void> {
  await updateDoc(doc(db, 'users', uid), { lastLoginAt: serverTimestamp() });
}

export async function updateDisplayName(uid: string, displayName: string): Promise<void> {
  await updateDoc(doc(db, 'users', uid), { displayName, updatedAt: serverTimestamp() });
}
