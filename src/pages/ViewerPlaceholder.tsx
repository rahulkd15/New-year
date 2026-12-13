import { useParams } from 'react-router-dom';

export function ViewerPlaceholder() {
  const { slug } = useParams();
  return (
    <main className="flex min-h-[100dvh] items-center justify-center px-6 text-center">
      <p className="text-ink-soft">Public viewer for <code>{slug}</code> arrives in Phase 4. It is deliberately outside the login guard.</p>
    </main>
  );
}
