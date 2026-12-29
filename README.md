# agathayin.net

Personal portfolio for Agatha Yin: Next.js (App Router, static export), TypeScript and Tailwind.

```
npm run dev     # local dev
npm run build   # static export to out/
npm start       # serve out/
```

## Structure

- `src/app/(site)/`: portfolio pages with header and footer (`/`, `/projects`)
- `src/app/<demo>/`: full-screen UI demos with no portfolio chrome (product-list-with-cart, room-homepage, …)
- `src/data/projects.ts`: **single source for every project card**. Older projects link to `https://agathayin.github.io/<path>` through `IO()`.
- `src/data/skills.ts`, `src/data/site.ts`: skill chips, name, email and socials
- `public/images/projects/`: all card images are local, so the site also works when iframed from agathayin.github.io

## Adding a project

Add an entry to `src/data/projects.ts` and drop its image in `public/images/projects/`. Set `featured: true` to show it on the homepage.

## Company case studies (images + text, no code)

Give the project a `caseStudy: { role, period, body, gallery }`. Then rename `src/app/(site)/_work` to `src/app/(site)/work`. It's parked under `_work` because static export fails when `generateStaticParams` returns no pages. Cards for projects with a `caseStudy` link to `/work/<slug>` automatically.

```
  (\(\
  (-.-)
 o_(")(")
```
