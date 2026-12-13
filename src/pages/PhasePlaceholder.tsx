import { useAuth } from '@/features/auth/AuthContext';
import { Button, LinkButton } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { usePageTitle } from '@/lib/usePageTitle';
import { firstName } from '@/lib/utils';

/** Stand-in for screens delivered in Phases 2–5. Replaced route by route. */
export function PhasePlaceholder({ title, phase }: { title: string; phase: number }) {
  usePageTitle(title);
  const { profile, signOut } = useAuth();
  return (
    <main className="flex min-h-[100dvh] flex-col bg-paper">
      <header className="container-x flex h-16 items-center justify-between">
        <Logo to="/dashboard" />
        <Button variant="ghost" size="sm" onClick={() => signOut()}>Log out</Button>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <h1 className="text-3xl font-extrabold">{profile ? `Welcome back, ${firstName(profile.displayName)}` : title}</h1>
        <p className="max-w-md text-ink-soft">“{title}” is built in Phase {phase}. Sign-in and your profile are working.</p>
        <LinkButton to="/" variant="secondary" className="mt-2">Back to home</LinkButton>
      </div>
    </main>
  );
}
