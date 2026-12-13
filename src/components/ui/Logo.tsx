import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('h-8 w-8', className)} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#1B1B2F" />
      <path d="M32 12l4.2 11.8L48 28l-11.8 4.2L32 44l-4.2-11.8L16 28l11.8-4.2z" fill="#E8BD5B" />
      <circle cx="47" cy="47" r="4" fill="#5B5BF0" />
    </svg>
  );
}

export function Logo({ to = '/', className, light }: { to?: string; className?: string; light?: boolean }) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500', className)} aria-label="NEWYEARLY home">
      <LogoMark />
      <span className={cn('font-display text-[1.15rem] font-extrabold tracking-tight', light ? 'text-white' : 'text-ink')}>NEWYEARLY</span>
    </Link>
  );
}
