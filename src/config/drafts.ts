/** Placeholders are visible while developing and in Vercel previews, never in production. */
export const showDrafts =
  import.meta.env.DEV || process.env.VERCEL_ENV === 'preview' || process.env.SHOW_DRAFTS === '1';
