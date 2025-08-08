# Alpha American Company Corporation — One Page

React + Vite + Tailwind one-page website, ready for Vercel.

## Quick start

```bash
npm i
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub).
2. On Vercel, **New Project** → import the repo.
3. Framework preset: **Vite** (auto-detected).
4. Build command: `npm run build`
5. Output directory: `dist`
6. No additional settings required.

## Branding

- Colors:
  - Navy: `#0B2239`
  - Red: `#C61F2C`

- Replace `/public/logo.svg` with your official transparent logo file if desired.
- Update OG image in `/public/og-image.png` when you have real photography.

## Contact Form (works now)

- The form posts to **FormSubmit** using `contact@alphaamericancorp.com` as recipient.
- First submission triggers a verification email to approve the address. After that, it just works—no server needed.

If you prefer EmailJS later, add the package and switch logic in `Contact.jsx` accordingly.

## SEO

- Title, meta description, OG tags already added in `index.html`.
- Favicon is under `/public/favicon.svg`.

## Sections

- Header (sticky), Hero, Services (9 cards), Quality (6 cards), Contact (form), Footer.
- Smooth hover states, responsive layout.

— Generated 2025-08-08 19:55:34 UTC