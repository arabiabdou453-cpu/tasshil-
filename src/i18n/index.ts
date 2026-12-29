import { site } from '../config/site';
import { ar } from './ar';
import { fr } from './fr';

export const langs = ['fr', 'ar'] as const;
export type Lang = (typeof langs)[number];

const dictionaries = { fr, ar };
export const useText = (lang: Lang) => dictionaries[lang];

export const direction = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');
export const otherLang = (lang: Lang): Lang => (lang === 'fr' ? 'ar' : 'fr');

/** Every page of the site, without its language prefix. */
export const routes = {
  home: '',
  custom: '/logiciel-sur-mesure',
  work: '/realisations/dentilo',
  dentilo: '/dentilo',
  about: '/a-propos',
  contact: '/contact',
  legal: '/mentions-legales',
  privacy: '/confidentialite',
} as const;
export type RouteName = keyof typeof routes;

export const href = (lang: Lang, route: RouteName) => `/${lang}${routes[route]}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

/** One static page per language. */
export const langPaths = () => langs.map((lang) => ({ params: { lang }, props: { lang } }));
