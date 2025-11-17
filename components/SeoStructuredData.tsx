import type { Dictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/lib/i18n/config';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createHotelSchema,
  createRoomsItemListSchema,
} from '@/lib/seo/schema';
import {
  DEFAULT_OPEN_GRAPH_IMAGE,
  getHomeCanonicalPath,
  getRoomsCanonicalPath,
} from '@/lib/seo/config';
import { getFaqContent, getSeoContent } from '@/lib/seo/content';

type StructuredDataPage = 'home' | 'rooms';

interface SeoStructuredDataProps {
  dictionary: Dictionary;
  locale: Locale;
  page: StructuredDataPage;
}

/** Renders JSON-LD structured data tailored to the current page and locale. */
export function SeoStructuredData({ dictionary, locale, page }: SeoStructuredDataProps) {
  const seoContent = getSeoContent(locale);
  const canonicalPath = page === 'home' ? getHomeCanonicalPath(locale) : getRoomsCanonicalPath(locale);

  const structuredDataEntries: Array<Record<string, unknown>> = [
    createHotelSchema({
      seoContent,
      canonicalPath,
      openGraphImage: DEFAULT_OPEN_GRAPH_IMAGE,
      rooms: dictionary.roomsData,
    }),
    createBreadcrumbSchema({ breadcrumbs: seoContent.breadcrumbs[page] }),
  ];

  if (page === 'home') {
    const faqSchema = createFaqSchema({ faq: getFaqContent(locale) });
    if (faqSchema) {
      structuredDataEntries.push(faqSchema);
    }
  }

  if (page === 'rooms') {
    const itemListSchema = createRoomsItemListSchema({
      rooms: dictionary.roomsData,
      canonicalPath,
    });
    if (itemListSchema) {
      structuredDataEntries.push(itemListSchema);
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredDataEntries, null, 0),
      }}
    />
  );
}
