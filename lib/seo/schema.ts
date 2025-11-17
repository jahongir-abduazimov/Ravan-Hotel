import type { RoomDictionaryItem } from '@/lib/i18n/dictionaries';
import { buildAbsoluteUrl } from './config';
import type { FaqContent, SeoContent } from './content';

interface HotelSchemaParams {
  seoContent: SeoContent;
  canonicalPath: string;
  openGraphImage: string;
  rooms: RoomDictionaryItem[];
}

interface BreadcrumbSchemaParams {
  breadcrumbs: Array<{ name: string; path: string }>;
}

interface FaqSchemaParams {
  faq: FaqContent;
}

interface RoomsItemListParams {
  rooms: RoomDictionaryItem[];
  canonicalPath: string;
}

/** Creates a JSON-LD schema representation of the hotel using localized SEO content. */
export function createHotelSchema({
  seoContent,
  canonicalPath,
  openGraphImage,
  rooms,
}: HotelSchemaParams) {
  const { hotel } = seoContent;

  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': `${buildAbsoluteUrl(canonicalPath)}#hotel`,
    name: hotel.name,
    description: hotel.description,
    url: buildAbsoluteUrl(canonicalPath),
    image: buildAbsoluteUrl(openGraphImage),
    starRating: {
      '@type': 'Rating',
      ratingValue: hotel.starRating,
      bestRating: 5,
    },
    priceRange: hotel.priceRange,
    telephone: hotel.telephone,
    email: hotel.email,
    checkinTime: hotel.checkInTime,
    checkoutTime: hotel.checkOutTime,
    currenciesAccepted: hotel.currenciesAccepted,
    paymentAccepted: hotel.paymentAccepted.join(', '),
    address: {
      '@type': 'PostalAddress',
      streetAddress: hotel.address.streetAddress,
      addressLocality: hotel.address.addressLocality,
      addressRegion: hotel.address.addressRegion,
      postalCode: hotel.address.postalCode,
      addressCountry: hotel.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: hotel.geo.latitude,
      longitude: hotel.geo.longitude,
    },
    amenityFeature: hotel.amenities.map((amenity) => ({
      '@type': 'LocationFeatureSpecification',
      name: amenity,
    })),
    sameAs: hotel.sameAs,
    availableLanguage: hotel.languagesSpoken,
    makesOffer: rooms.map((room) => ({
      '@type': 'Offer',
      name: room.title,
      description: room.description,
      priceCurrency: hotel.currencyCode,
      price: room.price,
      availability: 'https://schema.org/InStock',
      itemOffered: {
        '@type': 'Accommodation',
        name: room.title,
        occupancy: {
          '@type': 'QuantitativeValue',
          maxValue: room.guests,
        },
      },
    })),
  };
}

/** Generates a localized breadcrumb schema for structured data. */
export function createBreadcrumbSchema({ breadcrumbs }: BreadcrumbSchemaParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: breadcrumb.name,
      item: buildAbsoluteUrl(breadcrumb.path),
    })),
  };
}

/** Produces FAQ structured data entries based on localized content. */
export function createFaqSchema({ faq }: FaqSchemaParams) {
  if (!faq.items.length) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** Creates an ItemList schema enumerating available rooms for the rooms listing page. */
export function createRoomsItemListSchema({ rooms, canonicalPath }: RoomsItemListParams) {
  if (!rooms.length) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: rooms.map((room, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: room.title,
      description: room.description,
      url: buildAbsoluteUrl(canonicalPath),
    })),
  };
}
