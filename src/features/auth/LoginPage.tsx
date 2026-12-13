import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { GoogleIcon } from '@/components/ui/GoogleIcon';
import { FullScreenLoader } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { explainError } from '@/lib/utils';
import { usePageTitle } from '@/lib/usePageTitle';
import { isFirebaseConfigured } from '@/lib/firebase';
import { useAuth } from './AuthContext';
import { safeRedirect } from './guards';
import { SetupRequired } from './SetupRequired';

const STARS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 1 + (i % 3),
  delay: (i % 9) * 0.45,
}));

export function LoginPage() {
  usePageTitle('Sign in');
  const { status, signInWithGoogle } = useAuth();
  const location = useLocation();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const from = (location.state as { from?: string } | null)?.from;

  if (!isFirebaseConfigured) return <SetupRequired />;
  if (status === 'loading') return <FullScreenLoader label="Checking your account" />;
  if (status === 'ready') return <Navigate to={safeRedirect(from)} replace />;
  if (status === 'needsOnboarding') return <Navigate to="/onboarding" replace state={{ from }} />;

  async function handleGoogle() {
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      toast.error(explainError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative grid min-h-[100dvh] overflow-hidden bg-[#14142A] lg:grid-cols-2">
      {/* Brand side */}
      <section className="relative hidden flex-col justify-between p-12 text-white lg:flex" aria-hidden="true">
        {STARS.map((s, i) => (
          <span key={i} className="absolute animate-twinkle rounded-full bg-gold-400" style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size + 1, height: s.size + 1, animationDelay: `${s.delay}s` }} />
        ))}
        <Logo light to="/" />
        <div className="relative max-w-md">
          <p className="font-display text-6xl font-extrabold leading-[1.02] text-gold-400">2027</p>
          <p className="mt-4 font-display text-3xl font-bold leading-tight">Create Something Special. Share Something Beautiful.</p>
        </div>
        <p className="relative text-sm text-white/55">Personal greeting websites, ready to share in minutes.</p>
      </section>

      {/* Form side */}
      <section className="relative flex items-center justify-center bg-paper px-5 py-10 lg:rounded-l-[2rem]">
        <div className="w-full max-w-sm animate-rise">
          <div className="mb-10 lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Welcome to NEWYEARLY</h1>
          <p className="mt-3 text-ink-soft">Sign in to build and manage your greeting websites. Your friends never need an account to open them.</p>

          <Button variant="secondary" size="lg" className="mt-8 w-full gap-3 border-ink/15 shadow-card" onClick={handleGoogle} loading={busy}>
            {!busy && <GoogleIcon />}
            Continue with Google
          </Button>

          <p className="mt-5 flex items-start gap-2 text-sm text-ink-mute">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            We only use your name, email and photo to set up your account.
          </p>
          <p className="mt-8 text-sm text-ink-mute">
            By continuing you agree to our <Link to="/terms" className="font-medium text-ink underline underline-offset-2">Terms</Link> and <Link to="/privacy" className="font-medium text-ink underline underline-offset-2">Privacy Policy</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
