import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Layers, Menu, MousePointerClick, QrCode, Share2, ShieldCheck, Smartphone, Sparkles, X, Music2 } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LinkButton } from '@/components/ui/Button';
import { THEME_META } from '@/features/themes/themeMeta';
import { usePageTitle } from '@/lib/usePageTitle';
import { contactEmail } from '@/lib/utils';
import { useAuth } from '@/features/auth/AuthContext';
import { TemplatePreview } from './TemplatePreview';

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#templates', label: 'Templates' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { status } = useAuth();
  const signedIn = status === 'ready' || status === 'needsOnboarding';
  return (
    <header className="sticky top-0 z-40 border-b border-paper-line/70 bg-paper/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((n) => <a key={n.href} href={n.href} className="text-sm font-medium text-ink-soft hover:text-ink">{n.label}</a>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {signedIn ? (
            <LinkButton to="/dashboard" size="sm">Open dashboard</LinkButton>
          ) : (
            <>
              <LinkButton to="/login" variant="ghost" size="sm">Log in</LinkButton>
              <LinkButton to="/create" size="sm">Get started</LinkButton>
            </>
          )}
        </div>
        <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="container-x flex flex-col gap-1 border-t border-paper-line pb-5 pt-3 md:hidden">
          {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 font-medium">{n.label}</a>)}
          {signedIn ? (
            <LinkButton to="/dashboard" className="mt-2">Open dashboard</LinkButton>
          ) : (
            <>
              <LinkButton to="/login" variant="secondary" className="mt-2">Log in</LinkButton>
              <LinkButton to="/create">Get started</LinkButton>
            </>
          )}
        </div>
      )}
    </header>
  );
}

function PhoneHero() {
  const theme = THEME_META[0];
  return (
    <div className="relative mx-auto w-[15.5rem] sm:w-[17rem]" aria-hidden="true">
      <div className="absolute -inset-10 -z-10 rounded-full bg-brand-100/70 blur-3xl" />
      <div className="animate-drift rounded-[2.4rem] border-[7px] border-ink bg-ink p-0 shadow-lift">
        <div className="relative overflow-hidden rounded-[1.9rem]" style={{ background: theme.bg, color: theme.fg, fontFamily: theme.font }}>
          <div className="flex aspect-[9/17] flex-col items-center justify-center px-6 text-center">
            {[['18%', '14%', '0s'], ['78%', '20%', '1s'], ['30%', '82%', '1.8s'], ['84%', '70%', '.6s']].map(([l, t, d]) => (
              <span key={l + t} className="absolute h-1.5 w-1.5 animate-twinkle rounded-full bg-gold-400" style={{ left: l, top: t, animationDelay: d }} />
            ))}
            <p className="text-sm opacity-80">Happy New Year</p>
            <p className="mt-1 text-6xl font-bold leading-none text-gold-400">2027</p>
            <p className="mt-3 text-2xl font-bold">Rahul</p>
            <p className="mt-4 text-xs leading-relaxed opacity-80">May this year bring you happiness, success and countless beautiful memories.</p>
            <span className="mt-6 rounded-full bg-gold-400 px-4 py-2 text-xs font-bold text-black">Open your surprise</span>
          </div>
          <div className="flex justify-center gap-1.5 pb-4">
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-1 rounded-full ${i === 0 ? 'w-5 bg-gold-400' : 'w-1.5 bg-white/30'}`} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="container-x grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.15fr_.85fr] lg:pb-28 lg:pt-20">
      <div>
        <h1 className="text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.4rem]">Make New Year Wishes More Personal.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          Build a multi-page New Year 2027 greeting website for someone you care about. Pick a theme, write your message, and send it as a link or QR code. No code, and your friend doesn’t need an account to open it.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to="/create" size="lg">Create your website</LinkButton>
          <a href="#templates" className="inline-flex min-h-[3.25rem] items-center justify-center rounded-xl border border-paper-line bg-white px-7 font-semibold hover:bg-paper">See templates</a>
        </div>
        <p className="mt-5 text-sm text-ink-mute">Free to start. Sign in with Google.</p>
      </div>
      <PhoneHero />
    </section>
  );
}

const STEPS = [
  { icon: Layers, title: 'Choose a template', text: 'Start from one of ten themes, from quiet and minimal to loud and festive. You can switch themes later without losing a word.' },
  { icon: MousePointerClick, title: 'Personalize your message', text: 'Edit every page in a live preview: the greeting, memories, wishes, photos, colours and animations.' },
  { icon: Share2, title: 'Share your website', text: 'Publish to get a private-looking link and a downloadable QR code. Anyone you send it to can open it instantly.' },
];

function HowItWorks() {
  return (
    <section className="border-y border-paper-line bg-white py-20" aria-labelledby="how">
      <div className="container-x">
        <h2 id="how" className="max-w-xl text-3xl font-extrabold sm:text-4xl">From blank page to sent in three steps</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display font-bold text-gold-400">{i + 1}</span>
                <s.icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Templates() {
  const featured = THEME_META.filter((t) => ['midnight-gold', 'romantic-hearts', 'fireworks-night', 'family-memories', 'galaxy-dreams', 'minimal-white'].includes(t.id));
  const names = ['Rahul', 'Ananya', 'Meera', 'Mom & Dad', 'Aarav', 'Sana'];
  return (
    <section id="templates" className="container-x scroll-mt-20 py-20" aria-labelledby="tpl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 id="tpl" className="text-3xl font-extrabold sm:text-4xl">Ten themes, each with its own personality</h2>
          <p className="mt-3 max-w-xl text-ink-soft">Different type, colour and motion for every mood. Here are six of them.</p>
        </div>
        <LinkButton to="/create" variant="secondary">Start with a theme</LinkButton>
      </div>
      <div className="-mx-5 mt-10 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
        {featured.map((t, i) => (
          <figure key={t.id} className="w-44 shrink-0 snap-start sm:w-auto">
            <TemplatePreview theme={t} name={names[i]} />
            <figcaption className="mt-3">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-ink-mute">{t.blurb}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: Smartphone, title: 'Real multi-page experience', text: 'Welcome, message, memories, wishes and a final surprise, with smooth Previous and Next navigation. Add, remove or reorder pages.' },
  { icon: Sparkles, title: 'Fireworks, stars and confetti', text: 'Optional animations you can turn off for speed. Every one respects the visitor’s reduced-motion setting.' },
  { icon: Music2, title: 'Music, only when they press play', text: 'Add background music with a clear play button. Nothing ever starts on its own.' },
  { icon: QrCode, title: 'Link and QR code', text: 'Copy the link or download a PNG QR code that opens exactly your published site.' },
  { icon: ShieldCheck, title: 'Open for them, locked for you', text: 'Visitors need no login. Only you can edit, unpublish or delete. Unpublish and the link stops working right away.' },
  { icon: Layers, title: 'Switch themes any time', text: 'Your words and photos are stored separately from the design, so changing the look never loses content.' },
];

function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-ink py-20 text-white" aria-labelledby="feat">
      <div className="container-x">
        <h2 id="feat" className="max-w-2xl text-3xl font-extrabold sm:text-4xl">Everything a greeting needs, nothing to code</h2>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title}>
              <f.icon className="h-6 w-6 text-gold-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  { q: 'Does my friend need an account to open the website?', a: 'No. Anyone with the link or QR code can open a published greeting right away, with no login or sign-up.' },
  { q: 'Do I need to know how to code?', a: 'No. You edit text, photos, colours and animations in a visual editor and see the result live.' },
  { q: 'Can I change my website after sharing it?', a: 'Yes. Edit it, then publish again. The link stays the same, so people who already have it see the latest version.' },
  { q: 'What happens if I unpublish?', a: 'The link stops working immediately and shows an “unavailable” page. Your project stays in your account, so you can publish again later.' },
  { q: 'Is my personal information visible on the website?', a: 'No. Published pages contain only the greeting content you wrote. Your email and profile are never part of it.' },
  { q: 'Can I delete everything?', a: 'Yes. Deleting a project removes its published page too, and deleting your account removes all your projects.' },
];

function Faq() {
  return (
    <section className="container-x max-w-3xl py-20" aria-labelledby="faq">
      <h2 id="faq" className="text-3xl font-extrabold sm:text-4xl">Questions people ask</h2>
      <div className="mt-8 divide-y divide-paper-line border-y border-paper-line">
        {FAQS.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
              {f.q}
              <ChevronDown className="h-5 w-5 shrink-0 text-ink-mute transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="container-x pb-20">
      <div className="rounded-3xl bg-brand-600 px-6 py-14 text-center text-white sm:px-12">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-4xl">Create Something Special. Share Something Beautiful.</h2>
        <LinkButton to="/create" variant="dark" size="lg" className="mt-8">Create your website</LinkButton>
      </div>
    </section>
  );
}

function Footer() {
  const email = contactEmail();
  return (
    <footer className="border-t border-paper-line bg-white py-10">
      <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-ink-mute">© 2026 NEWYEARLY</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft" aria-label="Footer">
          <Link to="/privacy" className="hover:text-ink">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-ink">Terms</Link>
          {email && <a href={`mailto:${email}`} className="hover:text-ink">Contact</a>}
        </nav>
      </div>
    </footer>
  );
}

export function LandingPage() {
  usePageTitle('');
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Templates />
        <Features />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
