import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n/config';
import { buildAbsoluteUrl, getHomeCanonicalPath, getRoomsCanonicalPath } from '@/lib/seo/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const localeEntries = locales.flatMap((locale) => [
    {
      url: buildAbsoluteUrl(getHomeCanonicalPath(locale)),
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl(getRoomsCanonicalPath(locale)),
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ]);

  return [
    {
      url: buildAbsoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...localeEntries,
  ];
}
