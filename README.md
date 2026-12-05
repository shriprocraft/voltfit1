# VOLT FIT website

Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn-style UI, Framer Motion.

    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start
    npm run typecheck

## Before going live

1. Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the real domain, then rebuild.
2. **Hero image (`public/images/hero.webp`):** supplied by the site owner; its source, rights and whether
   it is a genuine photograph are unverified. It shows Chris Bumstead and RAW Nutrition branding.
   **Chris Bumstead photos:** CC BY 3.0 covers copyright only. It does not grant permission to use a
   real person's likeness to advertise a business, and the shirt shows the Gymshark logo. Get written
   permission, or replace the `cbum` entry in `lib/images.ts` (and the captions in `hero.tsx` and
   `motivation.tsx`) with photos of VOLT FIT's own members or trainers, with their consent.
3. Replace the other illustrative photos with real photos of the gym.
4. Add social profile URLs in `lib/site.ts`.
5. Connect an email service in `components/sections/newsletter.tsx`, or remove the section.
6. Check that the map pin and the "Google reviews" link open the right listing.
