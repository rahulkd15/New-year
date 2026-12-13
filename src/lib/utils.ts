export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function firstName(name: string | undefined | null): string {
  return (name ?? '').trim().split(/\s+/)[0] ?? '';
}

export function contactEmail(): string | undefined {
  return import.meta.env.VITE_CONTACT_EMAIL || undefined;
}

/** Friendly message for Firebase auth/firestore errors. */
export function explainError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled. Tap the button to try again.';
    case 'auth/network-request-failed':
    case 'unavailable':
    case 'firestore/unavailable':
      return 'Network problem. Check your connection and try again.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorised for sign-in. Add it under Firebase Console > Authentication > Settings > Authorized domains.';
    case 'permission-denied':
    case 'firestore/permission-denied':
      return 'You do not have permission to do that. Try signing out and back in.';
    case 'auth/operation-not-allowed':
      return 'Google sign-in is not enabled for this Firebase project yet.';
    default:
      return 'Something went wrong. Please try again.';
  }
}
