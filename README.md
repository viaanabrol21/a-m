# AMIMT Pathankot — Homepage demo (Next.js)

## Run it
```bash
npm install
npm run dev        # open http://127.0.0.1:3001
```
Production: `npm run build` followed by `npm start` (also port 3001), or deploy the folder to Vercel.

The project installs a compatible Node 22 runtime as a development dependency. Run commands through `npm run` so they use that runtime. The installed Tailwind toolchain requires Node 22.12 or newer; Node 22.2 fails with `ERR_REQUIRE_ESM` while processing CSS. If you use nvm, `nvm install` and `nvm use` read the compatible version from `.nvmrc`.

Only run one development server for this project at a time. If Next.js reports another server is already running, stop that project server before restarting.

## GitHub Pages
Every push to `main` builds a static export and deploys it with `.github/workflows/deploy-pages.yml`
to https://viaanabrol21.github.io/a-m/. The build sets `GITHUB_PAGES=true`, which turns on
`output: "export"` and `basePath` in `next.config.ts`. Use `asset("/images/...")` from `lib/asset.ts`
for any new `<img>` path so the `/a-m` prefix is added. GitHub Pages can't send the security headers
from `next.config.ts`; they only apply when the site runs on a server (e.g. Vercel).

## Where to edit
- **All text, numbers, contacts, programmes, leaders, notices, events, downloads and photos:** `data/site.ts`
- Colours and fonts: `app/globals.css` (the `@theme` block)
- Logo: `public/brand/crest.png` (cut from the banner on amimt.org.in, only ~146 px wide).
  Replace it with the institute's original high-resolution logo at the same path.
  The browser icons are `app/icon.png` and `app/apple-icon.png`.
- Fonts: Playfair Display (headings) and Poppins (body), self-hosted via Fontsource.
- Navigation and mega-menu content: `mainNav` in `data/site.ts`.

## Before showing the client
1. **Leadership:** names, photos and messages for the Chairman, Vice-Chairman and Director
   come from amimt.org.in. Ask the institute for higher-resolution photos of the Chairman and
   Vice-Chairman (the website only has small office shots). Originals are in
   `public/images/leaders/originals/`.
2. Replace the stock photos with the institute's own (put them in `public/images/`).
3. Check every item marked `CONFIRM` in `data/site.ts`: year, affiliation, phones, email,
   address, the B.Sc Anaesthesia & OT programme, and the career list.
4. Gallery photos, press clippings and the recruiter list come from amimt.org.in and its
   job fair posters (2016, 2019, 2021). Check the recruiter names with the placement cell.
5. Notices, events and downloads are samples. Replace them with real ones and link the PDFs.
6. Add the real social media links (`site.social`).

## Enquiry form
The hero form has no backend. It checks the input and then opens WhatsApp with the details
pre-filled, so the website stores nothing. Swap `onSubmit` in `components/EnquiryForm.tsx`
for an API route or CRM if leads need to be saved.

## Security
- Static page, no forms, no database, no third-party scripts or trackers; fonts are self-hosted.
- Security headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy)
  are set in `next.config.ts`.
- After switching to your own photos, remove `images.unsplash.com` from the CSP and `images` config.
