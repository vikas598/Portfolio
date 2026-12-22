# Vikas Chaturvedi: portfolio

Single-page portfolio built with Next.js (App Router), TypeScript and SCSS Modules.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Update it

All text and links are in `src/data/content.ts`. Colours, spacing and fonts are in `src/styles/_tokens.scss`.

- Photo: `public/images/vikas-chaturvedi.jpg`
- Resume: `public/Vikas_Chaturvedi_Resume.pdf`. The Resume link appears only if this file exists at build time.

## Deploy

Import the repository in Vercel; no settings or environment variables are needed.
For a custom domain, set `NEXT_PUBLIC_SITE_URL` to the full `https://` address.
