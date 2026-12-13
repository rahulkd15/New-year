import { LinkButton } from '@/components/ui/Button';
import { usePageTitle } from '@/lib/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-600">404</p>
      <h1 className="text-2xl font-bold">We can’t find that page</h1>
      <p className="max-w-sm text-ink-soft">The link may be mistyped or the page may have moved.</p>
      <LinkButton to="/" className="mt-2">Go to home</LinkButton>
    </main>
  );
}
