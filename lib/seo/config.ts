import { locales, type Locale } from '@/lib/i18n/config';

const DEFAULT_SITE_URL = 'https://www.carvonhotel.uz';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, '');

const LOCALE_LANGUAGE_TAGS: Record<Locale, string> = {
  uz: 'uz-UZ',
  ru: 'ru-RU',
  en: 'en-US',
};

export const SITE_NAME = 'Ravan Hotel';
export const DEFAULT_OPEN_GRAPH_IMAGE = '/img/hero-bg.webp';
export const TWITTER_SITE = '@RavanHotel';
export const TWITTER_CREATOR = '@RavanHotel';

/** Returns the canonical site URL configured for the project. */
export function getSiteUrl(): string {
  return SITE_URL;
}

/** Builds an absolute URL by joining the site URL with a provided pathname. */
export function buildAbsoluteUrl(pathname: string): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_URL}${normalizedPath}`;
}

/** Returns the IETF language tag associated with a locale. */
export function getLanguageTag(locale: Locale): string {
  return LOCALE_LANGUAGE_TAGS[locale];
}

/** Builds a hreflang map from locale-specific path definitions. */
export function getAlternateLanguageUrls(
  localePaths: Record<Locale, string>,
): Record<string, string> {
  return Object.entries(localePaths).reduce<Record<string, string>>(
    (accumulator, [locale, path]) => {
      accumulator[getLanguageTag(locale as Locale)] = buildAbsoluteUrl(path);
      return accumulator;
    },
    {},
  );
}

/** Provides alternate locale tags excluding the primary locale. */
export function getAlternateLocaleTags(primaryLocale: Locale): string[] {
  return locales
    .filter((locale) => locale !== primaryLocale)
    .map((locale) => getLanguageTag(locale));
}

/** Returns the localized canonical path for the home page. */
export function getHomeCanonicalPath(locale: Locale): string {
  return `/${locale}`;
}

/** Returns the localized canonical path for the rooms listing page. */
export function getRoomsCanonicalPath(locale: Locale): string {
  return `/${locale}/rooms`;
}
