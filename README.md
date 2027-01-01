# mallik-group-for-humanity-3d

Global 3D Digital Experience for **Mallik Group for Humanity**.
Target repository: `lifen8721-debug/mallik-group-for-humanity-3d`

> "Building a better world through technology, intelligence, education, sustainability and human collaboration."

## Existing Platform Preservation

This repository is built separately from the existing live **Shikshya Global AI** deployment (`https://mallik-group-api.netlify.app/`) so existing features, PWA support, and backend API routes remain untouched.

## Features & Pages

Ten routes are included:
- `/` — Cinematic 3D Home with procedural rotating Earth, Fresnel atmosphere, network arcs, core philosophy, and project showcase
- `/about` — Organisational overview and existing platform preservation summary
- `/mission` — Mission statement and six mission pillars (including Equality, Human Dignity & Inclusion)
- `/projects` — Keyboard-accessible filterable portal for Agrimind, Eco Thread, Humanity Nepal Software Factory, 2026 AI Studio Passport, and Shikshya Global AI
- `/research` — Active exploration and proposed research tracks
- `/open-source` — Build With Humanity community hub, contribution workflow, and verified repository directory
- `/impact` — Interactive Global Innovation Network linked to the rotating 3D globe
- `/founder` — Founder introduction for Niraj Mallik
- `/policies` — Anti-Discrimination, Inclusion, Non-Biometric Educational Access, and Accessibility Policy
- `/contact` — Collaboration enquiries with strict validation, transparent placeholders, and frontend demonstration mode

All project images are imported as static ES modules in `src/config/siteConfig.ts` so Vite bundles and hashes them reliably across production hosts.

## Installation

```bash
git clone <your-repo-url>
cd mallik-group-for-humanity-3d
cp .env.example .env
npm install
npm run dev
```

## Project Links & Environment Configuration

Update `.env` (or `src/config/siteConfig.ts`) with verified public values only:
- `VITE_CONTACT_EMAIL` — Official email address
- `VITE_GITHUB_ORG_URL` — Verified GitHub organisation URL
- `VITE_CONTACT_FORM_ENDPOINT` — Public HTTPS endpoint for a serverless contact backend (never place private API keys or SMTP passwords in `VITE_*` variables)
- `VITE_URL_*` and `VITE_REPO_*` — Verified live website and GitHub repository URLs for each initiative

Leave unverified entries blank. Unverified items render clear placeholder text instead of inactive or fabricated links.

## Build & Testing

```bash
npm run build
npm run preview
```

Before promoting to production:
1. Verify all 9 routes on mobile, tablet, and desktop viewports.
2. Test both 3D Globe mode and the 2D fallback / reduced-motion toggles.
3. Confirm browser DevTools console shows zero errors.
4. Measure actual Lighthouse scores against a preview deployment (`npm run preview` or a separate Netlify preview site).

## Separate Preview Deployment

Deploy as a **separate** preview site (do not overwrite `mallik-group-api.netlify.app`):
- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback is preconfigured in `public/_redirects`.

## Remaining Limitations

- Only **Shikshya Global AI** (`https://mallik-group-api.netlify.app/`) has a verified live URL at this time.
- GitHub organisation/repository links, official email, social URLs, and a live contact form endpoint are configured as placeholders until provided.
- Lighthouse scores should be measured on your deployed preview environment rather than assumed.
