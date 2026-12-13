# NEWYEARLY

No-code New Year greeting website builder. React + Vite + TypeScript + Tailwind + Firebase.

**Status: Phase 1 of 5** (setup, design system, landing page, Google sign-in, onboarding, security rules).
Routes for later phases exist as clearly labelled placeholders so the auth guards can be tested end to end.

## 1. Create the Firebase project
1. Firebase Console → **Add project**.
2. **Build → Authentication → Get started → Sign-in method → Google → Enable.** Pick a support email.
3. **Authentication → Settings → Authorized domains**: `localhost` is there by default; add your production domain later.
4. **Build → Firestore Database → Create database** (production mode, choose a region near your users).
5. **Project settings → Your apps → Web (`</>`)** → register an app → copy the config values.
6. Optional but recommended: **Build → App Check** → register the web app with reCAPTCHA v3 and put the site key in `VITE_APPCHECK_SITE_KEY`. Enforce App Check for Firestore only after you have confirmed the key works, or real users will be blocked.

## 2. Local setup
```bash
npm install
cp .env.example .env.local      # fill in the values from step 1.5
npm run dev                     # http://localhost:5173
```
Without `.env.local` the login page shows which variables are missing. Nothing is invented.

## 3. Deploy security rules and hosting
```bash
npm install -g firebase-tools
firebase login
firebase use --add              # choose your project
firebase deploy --only firestore:rules
npm run build
firebase deploy --only hosting
```
`firebase.json` rewrites every path to `index.html`, so refreshing `/w/:slug` works.

## 4. Security model (enforced in `firestore.rules`)
| Collection | Who can do what |
|---|---|
| `users/{uid}` | Only that user: read, create, update, delete. Email, uid and createdAt are immutable. |
| `projects/{id}` | Owner only: read, create, update, delete. Drafts are never public. `ownerId` can't be changed or forged. |
| `published/{slug}` | **Anyone can `get` one document by slug. Nobody can list it**, except an owner listing their own documents (used by account deletion). Only the owner can create, update or delete. |

Public snapshots may only contain: `ownerId` (opaque uid), `title`, `recipientName`, `senderName`, `themeId`, `pages`, `designSettings`, `publishedAt`, `updatedAt`. The rules reject any other field, so an email or profile can't be added by accident.

**Change from the rules I posted earlier:** `published` now allows an owner-filtered `list`, which account deletion needs in order to find every published page. Public users still cannot list.

## 5. Known limits
- This was written without network access, so `npm install`, type-checking and a live Firebase test have **not** been run. Run `npm run typecheck` first and send me any errors.
- Terms and Privacy pages are plain-language drafts. Have them reviewed before launch.
- The footer Contact link appears only when `VITE_CONTACT_EMAIL` is set.
