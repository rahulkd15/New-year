import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { usePageTitle } from '@/lib/usePageTitle';

function Shell({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  usePageTitle(title);
  return (
    <div className="min-h-[100dvh] bg-paper">
      <header className="container-x flex h-16 items-center"><Logo /></header>
      <main className="container-x max-w-3xl pb-24 pt-8">
        <h1 className="text-4xl font-extrabold">{title}</h1>
        <p className="mt-2 text-sm text-ink-mute">Last updated {updated}</p>
        <div className="mt-8 space-y-6 leading-relaxed text-ink-soft [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">{children}</div>
        <p className="mt-12 text-sm"><Link to="/" className="font-medium text-brand-600 underline underline-offset-2">Back to NEWYEARLY</Link></p>
      </main>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <Shell title="Privacy Policy" updated="December 2026">
      <p>NEWYEARLY lets you build personal greeting websites. This page explains what we store and who can see it.</p>
      <h2>What we collect</h2>
      <p>When you sign in with Google we receive your name, email address and profile photo. We store these with your account, together with the display name you choose and when you joined and last signed in. We also store the greeting projects you create: text, themes, settings and any images you add.</p>
      <h2>What visitors can see</h2>
      <p>When you publish a project, a copy of the greeting content is made available to anyone who has its link or QR code, with no login. That copy contains only the greeting itself: the recipient and sender names you entered, the pages and the design settings. It never includes your email address, Google profile or account details. Anyone who has the link can see it, so share it only with people you want to see it.</p>
      <h2>Unpublishing and deletion</h2>
      <p>Unpublishing removes the public copy immediately. Deleting a project removes both the project and its public copy. Deleting your account removes your profile, all of your projects and all of your published pages.</p>
      <h2>Service providers</h2>
      <p>We use Google Firebase (Authentication, Firestore and Hosting) to run the service. Their handling of data is described in Google’s own privacy documentation.</p>
      <h2>Your choices</h2>
      <p>You can change your display name, unpublish or delete any project, or delete your account from Account Settings at any time.</p>
    </Shell>
  );
}

export function TermsPage() {
  return (
    <Shell title="Terms of Service" updated="December 2026">
      <p>By using NEWYEARLY you agree to these terms.</p>
      <h2>Your content</h2>
      <p>You own what you create. You confirm that you have the right to use any text, names and images you add, and that you will not use NEWYEARLY to harass, deceive or harm anyone, to publish unlawful content, or to share other people’s private information.</p>
      <h2>Publishing</h2>
      <p>Published pages are viewable by anyone with the link. You are responsible for who you share it with. We may remove published pages that break these terms.</p>
      <h2>Your account</h2>
      <p>You sign in with your Google account and are responsible for activity under it. You can delete your account at any time from Account Settings.</p>
      <h2>Availability</h2>
      <p>The service is provided as is, without guarantees of uninterrupted availability. We may change or discontinue features with reasonable notice where possible.</p>
    </Shell>
  );
}
