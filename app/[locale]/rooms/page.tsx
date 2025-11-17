import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RoomsPageClient from '@/components/RoomsPageClient';
import { SeoStructuredData } from '@/components/SeoStructuredData';
import { defaultLocale, isLocale, locales, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import {
  DEFAULT_OPEN_GRAPH_IMAGE,
  SITE_NAME,
  TWITTER_CREATOR,
  TWITTER_SITE,
  buildAbsoluteUrl,
  getAlternateLanguageUrls,
  getAlternateLocaleTags,
  getLanguageTag,
  getRoomsCanonicalPath,
} from '@/lib/seo/config';
import { getRoomsPageMetadata } from '@/lib/seo/content';
import { DerivedFilters, extractFiltersFromSearchParams } from '@/lib/rooms/filters';

interface RoomsPageProps {
  params: Promise<{
    locale?: string;
  }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: RoomsPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const requestedLocale = resolvedParams.locale ?? defaultLocale;

  if (!isLocale(requestedLocale)) {
    return {};
  }

  const locale: Locale = requestedLocale;
  const roomsMetadata = getRoomsPageMetadata(locale);
  const canonicalPath = getRoomsCanonicalPath(locale);

  const languageAlternates = getAlternateLanguageUrls(
    locales.reduce<Record<Locale, string>>((accumulator, localeKey) => {
      accumulator[localeKey] = getRoomsCanonicalPath(localeKey);
      return accumulator;
    }, {} as Record<Locale, string>),
  );

  return {
    title: roomsMetadata.title,
    description: roomsMetadata.description,
    keywords: roomsMetadata.keywords,
    alternates: {
      canonical: buildAbsoluteUrl(canonicalPath),
      languages: languageAlternates,
    },
    openGraph: {
      title: roomsMetadata.openGraphTitle,
      description: roomsMetadata.openGraphDescription,
      type: 'website',
      url: buildAbsoluteUrl(canonicalPath),
      images: [
        {
          url: buildAbsoluteUrl(DEFAULT_OPEN_GRAPH_IMAGE),
          width: 1200,
          height: 630,
          alt: roomsMetadata.openGraphTitle,
        },
      ],
      siteName: SITE_NAME,
      locale: getLanguageTag(locale),
      alternateLocale: getAlternateLocaleTags(locale),
    },
    twitter: {
      card: 'summary_large_image',
      site: TWITTER_SITE,
      creator: TWITTER_CREATOR,
      title: roomsMetadata.openGraphTitle,
      description: roomsMetadata.openGraphDescription,
      images: [buildAbsoluteUrl(DEFAULT_OPEN_GRAPH_IMAGE)],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RoomsPage({ params, searchParams }: RoomsPageProps) {
  const resolvedParams = await params;
  const requestedLocale = resolvedParams.locale ?? defaultLocale;

  if (!isLocale(requestedLocale)) {
    notFound();
  }

  const locale: Locale = requestedLocale;
  const dictionary = getDictionary(locale);
  const resolvedSearchParams = (await searchParams) ?? {};
  const initialFilters: DerivedFilters = extractFiltersFromSearchParams(resolvedSearchParams);

  return (
    <>
      <SeoStructuredData dictionary={dictionary} locale={locale} page="rooms" />
      <RoomsPageClient initialFilters={initialFilters} />
    </>
  );
}
