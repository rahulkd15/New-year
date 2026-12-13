import { missingEnvKeys } from '@/lib/firebase';

export function SetupRequired() {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-xl flex-col justify-center gap-4 px-6 py-12">
      <h1 className="text-3xl font-bold">Firebase isn’t configured yet</h1>
      <p className="text-ink-soft">NEWYEARLY needs your Firebase project details to sign people in and save their work. Copy <code className="rounded bg-ink/5 px-1.5 py-0.5">.env.example</code> to <code className="rounded bg-ink/5 px-1.5 py-0.5">.env.local</code>, fill in these values, then restart the dev server:</p>
      <ul className="rounded-xl border border-paper-line bg-white p-4 font-mono text-sm">
        {missingEnvKeys.map((k) => <li key={k}>{k}</li>)}
      </ul>
      <p className="text-sm text-ink-mute">The README walks through creating the project and where to find each value.</p>
    </div>
  );
}
