import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'ko', 'ja'],
 
  // Used when no locale matches
  defaultLocale: 'ko'
});

export type Locale = (typeof routing.locales)[number];

/** The names in the language menu are in English on every version of the site. */
export const languageNames: Record<Locale, string> = { en: 'English', ko: 'Korean', ja: 'Japanese' };
