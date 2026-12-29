/**
 * Facts about Tasshil that appear on the site.
 *
 * `null` means "not decided yet". The public site hides the matching block, and
 * previews show a visible placeholder instead. `npm run launch-check` lists what
 * is still missing.
 */
type Localized = { fr: string; ar: string };

type Site = {
  phone: { display: string; e164: string };
  whatsapp: string;
  instagram: { handle: string; url: string };
  /** Presentation video, shown right after the hero. Put the files in /public. */
  video: { src: string; poster: string; captions: Localized } | null;
  /** Photo path in /public and two sentences about the team. */
  team: { photo: string; alt: Localized; text: Localized } | null;
  /** Dentilo price as it should be read, with its period. */
  dentiloPrice: Localized | null;
  legal: {
    company: string | null;
    registration: string | null;
    address: string | null;
    email: string | null;
    host: string;
  };
};

export const site: Site = {
  phone: { display: '0552 35 83 40', e164: '+213552358340' },
  whatsapp: '213552358340',
  instagram: { handle: '@tasshil.dz', url: 'https://www.instagram.com/tasshil.dz/' },
  video: null,
  team: null,
  dentiloPrice: null,
  legal: {
    company: null,
    registration: null,
    address: null,
    email: null,
    host: 'Vercel Inc.',
  },
};
