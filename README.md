# Nexusdemy

Landing page for Nexusdemy, the English and professional communication academy founded by Daniela Gómez Hernández.

Built with Next.js 16 (App Router) and React 19.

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

## Student area (`/students`)

Students sign in with a code sent to their email and see the materials of their open levels. Everything is managed in the Supabase dashboard:

- **Add a student:** Authentication > Users > Add user (tick "Auto Confirm User"), then add a row to `student_access` with the same email in lowercase and the level (1, 2 or 3).
- **Close or open a level:** change `active` on the student's row in `student_access`.
- **Add a link:** add a row to `materials` with the level, week, title and `url`. Set `published` to true to show it.
- **Add a file:** upload it in Storage > `materials`, then add a row to `materials` with its path in `file_path` instead of `url`.

This repository is public, so never put class materials in it. The access rules are in `supabase/migrations`, and `src/site/Students.jsx` is the page.
