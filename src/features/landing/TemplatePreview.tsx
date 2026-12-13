import type { ThemeMeta } from '@/features/themes/themeMeta';

/** A faithful miniature of what a recipient sees on the first page of a theme. */
export function TemplatePreview({ theme, name = 'Rahul' }: { theme: ThemeMeta; name?: string }) {
  return (
    <div className="relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-xl px-5 text-center" style={{ background: theme.bg, color: theme.fg, fontFamily: theme.font }}>
      <span className="absolute left-[14%] top-[12%] h-1.5 w-1.5 animate-twinkle rounded-full" style={{ background: theme.accent }} />
      <span className="absolute right-[18%] top-[22%] h-1 w-1 animate-twinkle rounded-full [animation-delay:1.2s]" style={{ background: theme.accent }} />
      <span className="absolute bottom-[20%] left-[22%] h-1 w-1 animate-twinkle rounded-full [animation-delay:2s]" style={{ background: theme.accent }} />
      <p className="text-[0.7rem] opacity-80">Happy New Year</p>
      <p className="mt-1 text-[2.6rem] leading-none" style={{ fontWeight: theme.weight, color: theme.accent }}>2027</p>
      <p className="mt-3 text-lg" style={{ fontWeight: theme.weight }}>{name}</p>
      <span className="mt-5 rounded-full px-3.5 py-1.5 text-[0.65rem] font-semibold" style={{ background: theme.accent, color: theme.bg.includes('#FAFAFA') ? '#fff' : '#111' }}>Open your surprise</span>
    </div>
  );
}
