const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Set NEXT_PUBLIC_SITE_URL for a custom domain; Vercel supplies its own URL otherwise. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
