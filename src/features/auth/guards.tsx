import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { FullScreenLoader } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { useAuth } from './AuthContext';

/** Protects creator routes (dashboard, editor, settings…). Never wrap /w/:slug with this. */
export function RequireAuth() {
  const { status, retry } = useAuth();
  const location = useLocation();

  if (status === 'loading') return <FullScreenLoader label="Checking your account" />;
  if (status === 'signedOut') return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  if (status === 'needsOnboarding') return <Navigate to="/onboarding" replace state={{ from: location.pathname + location.search }} />;
  if (status === 'error') {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-2xl font-bold">We couldn’t load your account</h1>
        <p className="max-w-sm text-ink-soft">This is usually a network problem. Check your connection and try again.</p>
        <Button onClick={retry}>Try again</Button>
      </div>
    );
  }
  return <Outlet />;
}

/** Safe post-login destination: only same-site paths, never external URLs. */
export function safeRedirect(from: unknown, fallback = '/dashboard'): string {
  return typeof from === 'string' && from.startsWith('/') && !from.startsWith('//') ? from : fallback;
}
