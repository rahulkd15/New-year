import { Loader2 } from 'lucide-react';

export function FullScreenLoader({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-3 bg-paper text-ink-soft" role="status">
      <Loader2 className="h-7 w-7 animate-spin text-brand-600" aria-hidden="true" />
      <span className="text-sm">{label}…</span>
    </div>
  );
}
