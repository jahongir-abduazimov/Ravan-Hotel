import type { Locale } from '@/lib/i18n/config';

export interface LocalGuideContent {
  title: string;
  subtitle: string;
  intro: string;
  highlights: Array<{
    title: string;
    description: string;
    distance: string;
  }>;
  tipsTitle: string;
  tips: Array<{
    title: string;
    description: string;
  }>;
  ctaLabel: string;
  ctaHref: string;
  ctaDescription: string;
}

export interface FaqContent {
  title: string;
  subtitle: string;
  description: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
}

interface SeoHotelContent {
  name: string;
  description: string;
  priceRange: string;
  starRating: number;
  telephone: string;
  email: string;
  currencyCode: string;
  currenciesAccepted: string;
  paymentAccepted: string[];
  checkInTime: string;
  checkOutTime: string;
  geo: {
    latitude: number;
    longitude: number;
  };
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  amenities: string[];
  sameAs: string[];
  languagesSpoken: string[];
}

export interface SeoContent {
  hotel: SeoHotelContent;
  breadcrumbs: {
    home: Array<{
      name: string;
      path: string;
    }>;
    rooms: Array<{
      name: string;
      path: string;
    }>;
  };
}

export interface RoomsPageMetadataContent {
  title: string;
  description: string;
  keywords: string[];
  openGraphTitle: string;
  openGraphDescription: string;
}

const LOCAL_GUIDE_CONTENT: Record<Locale, LocalGuideContent> = {
  uz: {
    title: 'Toshkentni kashf eting',
    subtitle: 'Mahalliy sayohat qo\'llanmasi',
    intro:
      "Ravan Hotel shaharning yirik biznes va madaniy markazlariga atigi bir necha daqiqa masofada joylashgan. Quyidagi joylar Toshkentga kelgan mehmonlarning sevimli manzillaridir.",
    highlights: [
      {
        title: 'Hazrati Imom majmuasi',
        description:
          'O\'zbekistonning ma\'naviy yuragi hisoblangan majmua qadimiy qo\'lyozmalar va xushmanzara hovlilar bilan mashhur.',
        distance: '12 daqiqa',
      },
      {
        title: 'Amir Temur xiyoboni',
        description:
          'Shahar markazidagi xiyobon, zamonaviy kafe va tarixiy obidalar bilan o\'ralgan. Kechki sayr uchun eng yaxshi joylardan biri.',
        distance: '8 daqiqa',
      },
      {
        title: 'Chorsu bozori',
        description:
          'Sharqona shukuhga boy qadimiy bozor. Mahalliy ziravorlar, hunarmandchilik buyumlari va milliy taomlar topasiz.',
        distance: '15 daqiqa',
      },
      {
        title: 'Toshkent City park',
        description:
          'Zamonaviy biznes markazi, restoranlar, shoular va oilaviy dam olish zonalari bilan mashhur hudud.',
        distance: '6 daqiqa',
      },
    ],
    tipsTitle: 'Sayohat bo\'yicha maslahatlar',
    tips: [
      {
        title: 'Transport',
        description:
          'Ravan Hotel mehmonlari uchun aeroport va vokzalgacha transfer xizmatlari mavjud. Metro bekati 5 daqiqa piyoda masofada.',
      },
      {
        title: 'Madaniy kunlik',
        description:
          'Shanba kunlari qadimiy shahar markazida piyodalar uchun sayohat ekskursiyalari tashkil etiladi. Resepsiyadan oldindan joy band qiling.',
      },
      {
        title: 'Gastronomiya',
        description:
          'Milliy taomlardan lazzatlanishni istasangiz, Ravan restoranida shashlik haftaligi va plov master-klasslari o\'tkaziladi.',
      },
    ],
    ctaLabel: 'Ekskursiya so\'rovini yuborish',
    ctaHref: '#contact',
    ctaDescription: 'Bizning concierge jamoamiz shaxsiy marshrut tuzib, siz uchun eng yaxshi variantlarni tanlab beradi.',
  },
  ru: {
    title: 'Откройте для себя Ташкент',
    subtitle: 'Путеводитель от Ravan Hotel',
    intro:
      'Отель Ravan расположен рядом с главными деловыми и культурными центрами города. Эти локации особенно популярны среди наших гостей.',
    highlights: [
      {
        title: 'Комплекс Хазрати Имам',
        description:
          'Исторический ансамбль с древними рукописями и живописными дворами. Обязателен к посещению для ценителей культуры.',
        distance: '12 минут',
      },
      {
        title: 'Сквер имени Амир Темура',
        description:
          'Центральная площадь, окружённая музеями, кафе и магазинами. Идеальна для вечерней прогулки.',
        distance: '8 минут',
      },
      {
        title: 'Базар Чорсу',
        description:
          'Аутентичный восточный рынок с пряностями, ремесленными изделиями и традиционной узбекской кухней.',
        distance: '15 минут',
      },
      {
        title: 'Парк Tashkent City',
        description:
          'Современный городской парк с ресторанами, фонтанами и площадками для семейного отдыха.',
        distance: '6 минут',
      },
    ],
    tipsTitle: 'Полезные советы',
    tips: [
      {
        title: 'Трансфер',
        description:
          'Мы организуем трансфер в аэропорт и на вокзал. Станция метро расположена в 5 минутах ходьбы.',
      },
      {
        title: 'Культурные мероприятия',
        description:
          'По субботам проводятся прогулочные экскурсии по историческому центру. Запишитесь заранее на ресепшене.',
      },
      {
        title: 'Кухня',
        description:
          'Попробуйте авторские блюда узбекской кухни в ресторане Ravan и отметьте мастер-классы по приготовлению плова.',
      },
    ],
    ctaLabel: 'Запросить маршрут',
    ctaHref: '#contact',
    ctaDescription: 'Консьерж подготовит индивидуальную программу, учитывая ваши интересы и время пребывания.',
  },
  en: {
    title: 'Explore Tashkent',
    subtitle: 'Your curated city guide',
    intro:
      'Ravan Hotel sits within minutes of Tashkent’s premier business hubs, museums, and dining districts. Here are highlights our guests love most.',
    highlights: [
      {
        title: 'Hazrati Imam Complex',
        description:
          'A spiritual landmark featuring centuries-old manuscripts and serene courtyards—a must for history enthusiasts.',
        distance: '12 min',
      },
      {
        title: 'Amir Temur Square',
        description:
          'The heart of the city with museums, cafés, and boutiques—perfect for an evening stroll.',
        distance: '8 min',
      },
      {
        title: 'Chorsu Bazaar',
        description:
          'A vibrant market filled with spices, handicrafts, and authentic Uzbek street food.',
        distance: '15 min',
      },
      {
        title: 'Tashkent City Park',
        description:
          'A contemporary park with waterfront promenades, restaurants, and family-friendly entertainment.',
        distance: '6 min',
      },
    ],
    tipsTitle: 'Insider tips',
    tips: [
      {
        title: 'Getting around',
        description:
          'Airport and railway transfers can be arranged through our concierge. The nearest metro station is a five-minute walk away.',
      },
      {
        title: 'Cultural calendar',
        description:
          'Join our Saturday walking tours through the old town. Reserve your spot with the front desk in advance.',
      },
      {
        title: 'Taste Uzbekistan',
        description:
          'Experience signature Uzbek dishes at Ravan Restaurant and don’t miss the weekly plov masterclass.',
      },
    ],
    ctaLabel: 'Plan my itinerary',
    ctaHref: '#contact',
    ctaDescription: 'Our concierge team will tailor a bespoke experience and secure reservations on your behalf.',
  },
};

const FAQ_CONTENT: Record<Locale, FaqContent> = {
  uz: {
    title: 'Ko\'p so\'raladigan savollar',
    subtitle: 'Ravan Hotel haqida tez-tez beriladigan savollar',
    description:
      'Bron qilishdan oldin bilishingiz kerak bo\'lgan eng muhim ma\'lumotlarni jamladik. Qo\'shimcha savollaringiz bo\'lsa, biz bilan bog\'laning.',
    items: [
      {
        question: 'Bron qilishni qanday tasdiqlashim mumkin?',
        answer:
          'Online so\'rov yuborilgach, 15 daqiqa ichida operatorimiz siz bilan bog\'lanadi. Oldindan to\'lov talab qilinmaydi, bron resepsiyada tasdiqlanadi.',
      },
      {
        question: 'Aeroportdan transfer bormi?',
        answer:
          'Ha, 24/7 transfer xizmati mavjud. Parvoz ma\'lumotlarini yuboring, siz uchun qulay vaqtda haydovchi kutadi.',
      },
      {
        question: 'Erta kirish yoki kech chiqish mumkinmi?',
        answer:
          'Xonalar bandligiga qarab ertaroq joylashish yoki kech chiqish imkoniyati bor. Oldindan resepsiyaga xabar bering.',
      },
      {
        question: 'Bolalar uchun qulayliklar qanday?',
        answer:
          'Oilaviy xonalar, qo\'shimcha beshiklar va bolalar uchun maxsus ovqatlanish menyusi mavjud.',
      },
    ],
  },
  ru: {
    title: 'Часто задаваемые вопросы',
    subtitle: 'Всё, что нужно знать перед бронированием',
    description:
      'Мы собрали ответы на самые популярные вопросы гостей. Если не нашли нужную информацию, свяжитесь с нами любым удобным способом.',
    items: [
      {
        question: 'Как подтвердить бронь?',
        answer:
          'После отправки онлайн-заявки вам позвонит специалист в течение 15 минут. Предоплата не требуется, подтверждение происходит на стойке регистрации.',
      },
      {
        question: 'Есть ли трансфер из аэропорта?',
        answer:
          'Да, мы организуем встречу в любое время суток. Сообщите данные рейса, и водитель будет ждать вас с табличкой.',
      },
      {
        question: 'Возможен ли ранний заезд или поздний выезд?',
        answer:
          'В зависимости от загрузки отеля мы предоставляем ранний заезд и поздний выезд. Пожалуйста, предупредите нас заранее.',
      },
      {
        question: 'Что предусмотрено для семей с детьми?',
        answer:
          'Мы предлагаем семейные номера, детские кроватки и адаптированное меню в ресторане.',
      },
    ],
  },
  en: {
    title: 'Frequently Asked Questions',
    subtitle: 'What guests ask before they book',
    description:
      'We gathered the most common questions to help you plan with confidence. If you need more details, our team is just a message away.',
    items: [
      {
        question: 'How do I confirm my reservation?',
        answer:
          'After you submit a booking request, our reservations specialist will contact you within 15 minutes. No prepayment is required; confirmation happens at check-in.',
      },
      {
        question: 'Do you offer airport transfers?',
        answer:
          'Yes, round-the-clock transfers are available. Share your flight details and our driver will meet you with a personalized sign.',
      },
      {
        question: 'Can I arrange early check-in or late check-out?',
        answer:
          'Subject to availability, we accommodate early arrivals and late departures. Please let us know ahead of time.',
      },
      {
        question: 'What amenities are available for families?',
        answer:
          'Family suites, complimentary cribs, and dedicated children’s dining options are ready upon request.',
      },
    ],
  },
};

const SEO_CONTENT: Record<Locale, SeoContent> = {
  uz: {
    hotel: {
      name: 'Ravan Hotel',
      description:
        'Ravan Hotel — Toshkent markazida joylashgan 4 yulduzli mehmonxona. Zamonaviy xonalar, konferensiya zallari va premium servis bilan har bir mehmonni iliq kutib olamiz.',
      priceRange: 'UZS 900 000 - 2 500 000',
      starRating: 4.5,
      telephone: '+998 71 123 45 67',
      email: 'info@carvonhotel.uz',
      currencyCode: 'UZS',
      currenciesAccepted: 'UZS, USD, EUR',
      paymentAccepted: ['Naqd', 'Visa', 'Mastercard', 'UZCARD', 'HUMO'],
      checkInTime: '14:00',
      checkOutTime: '12:00',
      geo: {
        latitude: 41.327545,
        longitude: 69.281731,
      },
      address: {
        streetAddress: 'Amir Temur ko\'chasi, 123-uy',
        addressLocality: 'Toshkent',
        addressRegion: 'Yunusobod tumani',
        postalCode: '100084',
        addressCountry: 'UZ',
      },
      amenities: [
        'Spa',
        'Basseyn',
        'Restoran',
        'Konferensiya zali',
        '24/7 resepsiya',
        'Tezkor Wi-Fi',
      ],
      sameAs: [
        'https://www.instagram.com/ravanhotel',
        'https://www.facebook.com/ravanhotel',
        'https://t.me/ravanhotel',
        'https://www.tripadvisor.com/Hotel_Review-g293968-d0000000-Reviews-Ravan_Hotel-Tashkent.html',
      ],
      languagesSpoken: ['O\'zbek', 'Rus', 'Ingliz'],
    },
    breadcrumbs: {
      home: [
        { name: 'Ravan Hotel', path: '/uz' },
      ],
      rooms: [
        { name: 'Ravan Hotel', path: '/uz' },
        { name: 'Xonalar', path: '/uz/rooms' },
      ],
    },
  },
  ru: {
    hotel: {
      name: 'Ravan Hotel',
      description:
        'Ravan Hotel — современный четырёхзвёздочный отель в центре Ташкента. Просторные номера, конференц-залы и внимательный сервис 24/7.',
      priceRange: 'UZS 900 000 - 2 500 000',
      starRating: 4.5,
      telephone: '+998 71 123 45 67',
      email: 'info@carvonhotel.uz',
      currencyCode: 'UZS',
      currenciesAccepted: 'UZS, USD, EUR',
      paymentAccepted: ['Наличные', 'Visa', 'Mastercard', 'UZCARD', 'HUMO'],
      checkInTime: '14:00',
      checkOutTime: '12:00',
      geo: {
        latitude: 41.327545,
        longitude: 69.281731,
      },
      address: {
        streetAddress: 'ул. Амир Темур, дом 123',
        addressLocality: 'Ташкент',
        addressRegion: 'Юнусабадский район',
        postalCode: '100084',
        addressCountry: 'UZ',
      },
      amenities: [
        'Спа и сауна',
        'Бассейн',
        'Авторская кухня',
        'Конференц-залы',
        'Круглосуточная стойка',
        'Скоростной Wi-Fi',
      ],
      sameAs: [
        'https://www.instagram.com/ravanhotel',
        'https://www.facebook.com/ravanhotel',
        'https://t.me/ravanhotel',
        'https://www.tripadvisor.com/Hotel_Review-g293968-d0000000-Reviews-Ravan_Hotel-Tashkent.html',
      ],
      languagesSpoken: ['Узбекский', 'Русский', 'Английский'],
    },
    breadcrumbs: {
      home: [
        { name: 'Ravan Hotel', path: '/ru' },
      ],
      rooms: [
        { name: 'Ravan Hotel', path: '/ru' },
        { name: 'Номера', path: '/ru/rooms' },
      ],
    },
  },
  en: {
    hotel: {
      name: 'Ravan Hotel',
      description:
        'Ravan Hotel is a four-star escape in the heart of Tashkent featuring contemporary rooms, versatile meeting spaces, and attentive round-the-clock hospitality.',
      priceRange: 'UZS 900,000 - 2,500,000',
      starRating: 4.5,
      telephone: '+998 71 123 45 67',
      email: 'info@carvonhotel.uz',
      currencyCode: 'UZS',
      currenciesAccepted: 'UZS, USD, EUR',
      paymentAccepted: ['Cash', 'Visa', 'Mastercard', 'UZCARD', 'HUMO'],
      checkInTime: '14:00',
      checkOutTime: '12:00',
      geo: {
        latitude: 41.327545,
        longitude: 69.281731,
      },
      address: {
        streetAddress: '123 Amir Temur Street',
        addressLocality: 'Tashkent',
        addressRegion: 'Yunusobod District',
        postalCode: '100084',
        addressCountry: 'UZ',
      },
      amenities: [
        'Spa & wellness',
        'Indoor pool',
        'Signature restaurant',
        'Conference halls',
        '24/7 front desk',
        'High-speed Wi-Fi',
      ],
      sameAs: [
        'https://www.instagram.com/ravanhotel',
        'https://www.facebook.com/ravanhotel',
        'https://t.me/ravanhotel',
        'https://www.tripadvisor.com/Hotel_Review-g293968-d0000000-Reviews-Ravan_Hotel-Tashkent.html',
      ],
      languagesSpoken: ['Uzbek', 'Russian', 'English'],
    },
    breadcrumbs: {
      home: [
        { name: 'Ravan Hotel', path: '/en' },
      ],
      rooms: [
        { name: 'Ravan Hotel', path: '/en' },
        { name: 'Rooms', path: '/en/rooms' },
      ],
    },
  },
};

const ROOMS_PAGE_METADATA: Record<Locale, RoomsPageMetadataContent> = {
  uz: {
    title: 'Ravan Hotel xonalari – Toshkentdagi hashamat va qulaylik',
    description:
      'Toshkentdagi Ravan Hotel xonalaridan o\'zingizga mosini tanlang. Deluxe, Suite va oilaviy variantlar, bepul Wi-Fi hamda ertalabki nonushta bilan.',
    keywords: [
      'toshkent mehmonxona xonalari',
      'ravanhotel rooms',
      'deluxe xona Toshkent',
      'toshkent oilaviy mehmonxona',
    ],
    openGraphTitle: 'Ravan Hotel xonalari',
    openGraphDescription: 'Zamonaviy dizayn, premium servis va shinam xonalar. Toshkentdagi unutilmas dam olish uchun Ravan Hotelni tanlang.',
  },
  ru: {
    title: 'Номера Ravan Hotel — комфорт в центре Ташкента',
    description:
      'Выберите идеальный номер в Ravan Hotel: стандартные, улучшенные и люкс категории с Wi-Fi, завтраком и сервисом 24/7.',
    keywords: [
      'отель ташкент номера',
      'ravanhotel номера',
      'люкс отель ташкент',
      'семейный отдых ташкент',
    ],
    openGraphTitle: 'Номера Ravan Hotel',
    openGraphDescription:
      'Современный дизайн, продуманные удобства и внимание к деталям — остановитесь в Ravan Hotel и откройте Ташкент с комфортом.',
  },
  en: {
    title: 'Rooms at Ravan Hotel — stay in the heart of Tashkent',
    description:
      'Discover spacious suites, deluxe rooms, and family-friendly options at Ravan Hotel. Complimentary Wi-Fi, breakfast, and concierge service included.',
    keywords: [
      'tashkent hotel rooms',
      'ravan hotel suites',
      'luxury hotel tashkent',
      'family friendly hotel tashkent',
    ],
    openGraphTitle: 'Ravan Hotel Rooms',
    openGraphDescription:
      'Experience contemporary comfort with curated amenities and intuitive service. Book your stay at Ravan Hotel in Tashkent.',
  },
};

export function getLocalGuideContent(locale: Locale): LocalGuideContent {
  return LOCAL_GUIDE_CONTENT[locale];
}

export function getFaqContent(locale: Locale): FaqContent {
  return FAQ_CONTENT[locale];
}

export function getSeoContent(locale: Locale): SeoContent {
  return SEO_CONTENT[locale];
}

export function getRoomsPageMetadata(locale: Locale): RoomsPageMetadataContent {
  return ROOMS_PAGE_METADATA[locale];
}
