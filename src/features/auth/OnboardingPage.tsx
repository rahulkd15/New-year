import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { FullScreenLoader } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { explainError } from '@/lib/utils';
import { usePageTitle } from '@/lib/usePageTitle';
import { useAuth } from './AuthContext';
import { safeRedirect } from './guards';
import { createProfile, DISPLAY_NAME_MAX, validateDisplayName } from './userService';

export function OnboardingPage() {
  usePageTitle('Set up your profile');
  const { status, user, refreshProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const from = (location.state as { from?: string } | null)?.from;

  const [name, setName] = useState(user?.displayName ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (status === 'loading') return <FullScreenLoader label="Checking your account" />;
  if (status === 'signedOut' || !user) return <Navigate to="/login" replace />;
  if (status === 'ready') return <Navigate to={safeRedirect(from)} replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    const result = validateDisplayName(name);
    if (!result.ok) { setError(result.error); return; }
    setError(null);
    setSaving(true);
    try {
      await createProfile(user!, result.value);
      await refreshProfile();
      toast.success('Profile saved. Welcome aboard!');
      navigate(safeRedirect(from), { replace: true });
    } catch (err) {
      toast.error(explainError(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="flex min-h-[100dvh] flex-col bg-paper">
      <header className="container-x flex h-16 items-center justify-between"><Logo to="/" /></header>
      <div className="flex flex-1 items-center justify-center px-5 pb-16">
        <form onSubmit={submit} className="w-full max-w-md animate-rise rounded-2xl border border-paper-line bg-white p-6 shadow-card sm:p-8" noValidate>
          <div className="flex items-center gap-3">
            {user.photoURL ? (
              <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="h-14 w-14 rounded-full object-cover" />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-700">{(name || 'N').charAt(0).toUpperCase()}</div>
            )}
            <div className="min-w-0">
              <p className="text-sm text-ink-mute">Signed in as</p>
              <p className="truncate font-medium">{user.email}</p>
            </div>
          </div>

          <h1 className="mt-7 text-2xl font-extrabold">What should we call you?</h1>
          <p className="mt-2 text-ink-soft">This is the name you’ll see in your dashboard. You can change it any time in settings.</p>

          <label htmlFor="displayName" className="mt-6 block text-sm font-semibold">Display name</label>
          <input
            id="displayName"
            className="field mt-2"
            value={name}
            maxLength={DISPLAY_NAME_MAX}
            autoComplete="nickname"
            autoFocus
            onChange={(e) => { setName(e.target.value); if (error) setError(null); }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'name-error' : undefined}
          />
          {error && <p id="name-error" className="mt-2 text-sm text-red-600" role="alert">{error}</p>}

          <Button type="submit" size="lg" className="mt-6 w-full" loading={saving}>Save and continue</Button>
          <button type="button" onClick={() => signOut()} className="mt-4 w-full text-center text-sm text-ink-mute hover:text-ink">Use a different Google account</button>
        </form>
      </div>
    </main>
  );
}
