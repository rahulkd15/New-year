import { createBrowserRouter } from 'react-router-dom';
import { LandingPage } from '@/features/landing/LandingPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { OnboardingPage } from '@/features/auth/OnboardingPage';
import { RequireAuth } from '@/features/auth/guards';
import { PrivacyPage, TermsPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PhasePlaceholder } from '@/pages/PhasePlaceholder';
import { ViewerPlaceholder } from '@/pages/ViewerPlaceholder';

export const router = createBrowserRouter([
  // Public
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/terms', element: <TermsPage /> },
  // Public greeting viewer: no auth guard, ever.
  { path: '/w/:slug', element: <ViewerPlaceholder /> },

  // Needs a Google session but not a profile yet
  { path: '/onboarding', element: <OnboardingPage /> },

  // Creator area: signed in + profile required
  {
    element: <RequireAuth />,
    children: [
      { path: '/dashboard', element: <PhasePlaceholder title="Dashboard" phase={2} /> },
      { path: '/projects', element: <PhasePlaceholder title="My Projects" phase={2} /> },
      { path: '/create', element: <PhasePlaceholder title="Create New Website" phase={2} /> },
      { path: '/editor/:id', element: <PhasePlaceholder title="Editor" phase={3} /> },
      { path: '/preview/:id', element: <PhasePlaceholder title="Preview" phase={3} /> },
      { path: '/share/:id', element: <PhasePlaceholder title="Share" phase={4} /> },
      { path: '/settings', element: <PhasePlaceholder title="Account Settings" phase={5} /> },
    ],
  },

  { path: '*', element: <NotFoundPage /> },
]);
