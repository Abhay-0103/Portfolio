# Abhay Singh, portfolio

A multi-page portfolio built with Next.js (App Router), TypeScript and Tailwind CSS.

**Live:** https://abhaysinghrajput.vercel.app/

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Editing

- `lib/data.ts` holds the profile, projects, experience, education and skills.
- `app/` holds one folder per page; `components/` holds shared UI.
- Images live in `public/images/`.
- `app/projects` reads repositories from GitHub on the server, cached for an hour, with `lib/repos-snapshot.json` as the fallback.

## Deploy

Deploy on Vercel with the framework preset set to **Next.js**.
