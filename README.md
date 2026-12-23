# Nexusdemy

Landing page for Nexusdemy, the English and professional communication academy founded by Daniela Gómez Hernández.

Built with Next.js 14 (App Router) and React 18.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Where to edit

- `src/brand.js` — brand name, logo words, owner, LinkedIn and WhatsApp number.
- `src/i18n.js` — all page copy.
- `src/site/Testimonials.jsx` — the testimonials form and list. New ones are saved in Supabase (table `testimonials`) and stay hidden until you set `approved` to true in the Table Editor. Link to share: `/#testimonials`.
- `src/legal.js` — Terms, Privacy and Cookies, in English and Spanish.
- `src/lessons.js` — the free mini lessons on `/resources`.
- `src/app/globals.css` — color palette and design tokens.
- `src/site/` — the page (`Site.jsx`) and its styles (`site.css`).
- `src/sections/World.jsx` and `src/components/skylines.js` — the world panorama and its city silhouettes.
