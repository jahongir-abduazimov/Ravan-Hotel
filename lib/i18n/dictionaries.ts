import { Locale } from "./config";
import { CountForms } from "./utils";

export interface NavigationDictionary {
  home: string;
  about: string;
  rooms: string;
  amenities: string;
  gallery: string;
  contact: string;
  book: string;
  bookShort: string;
  languagesLabel: string;
  languageNames: Record<Locale, string>;
}

export interface BookingFormDictionary {
  title: string;
  checkInLabel: string;
  checkOutLabel: string;
  guestsLabel: string;
  roomTypeLabel: string;
  selectRoomPlaceholder: string;
  firstNameLabel: string;
  lastNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  specialRequestsLabel: string;
  specialRequestsPlaceholder: string;
  cancel: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successMessage: string;
  successCta: string;
  closeAriaLabel: string;
  summary: {
    nightsLabel: string;
    nightlyRateLabel: string;
    totalLabel: string;
  };
  validation: {
    missingCheckIn: string;
    pastCheckIn: string;
    missingCheckOut: string;
    invalidCheckOut: string;
    missingRoomType: string;
    missingFirstName: string;
    missingLastName: string;
    emailOrPhoneRequired: string;
    invalidEmail: string;
    invalidPhone: string;
    guestsOutOfRange: string;
  };
  alerts: {
    submissionError: string;
  };
  units: {
    nights: CountForms;
    guests: CountForms;
    pricePerNightSuffix: string;
  };
}

export interface RoomDictionaryItem {
  id: number;
  title: string;
  description: string;
  price: number;
  size: string;
  beds: string;
  guests: number;
  image: string;
  images?: string[];
  amenities: string[];
  isPopular?: boolean;
  roomsCount?: number;
}

export interface RoomsSectionDictionary {
  sectionTitle: string;
  sectionSubtitle: string;
  filterApplied: string;
  filterDateRangeTemplate: string;
  filterGuestsTemplate: string;
  noResultsTitle: string;
  noResultsSubtitle: string;
  detailsHeader: string;
  detailsBedsLabel: string;
  amenitiesLabel: string;
  guestsLabelTemplate: string;
  sizeLabel: string;
  roomsCountLabelTemplate: string;
  priceLabel: string;
  priceSuffix: string;
  popularBadge: string;
  expandAriaLabel: { expand: string; collapse: string };
  bookCta: string;
}

export interface HeroDictionary {
  title: string;
  subtitle: string;
  description: string;
  bookingTitle: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  search: string;
  searchAlert: string;
  guestsNoun: { singular: string; plural: string };
}

export interface AboutDictionary {
  title: string;
  descriptionOne: string;
  descriptionTwo: string;
  features: Array<{
    title: string;
    subtitle: string;
  }>;
}

export interface AmenitiesDictionary {
  title: string;
  subtitle: string;
  stats: Array<{
    value: string;
    label: string;
  }>;
  items: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

export interface GalleryDictionary {
  title: string;
  subtitle: string;
  viewAllButton: string;
  categoryLabels: {
    interior: string;
    rooms: string;
    amenities: string;
  };
  modalCloseLabel: string;
}

export interface ContactDictionary {
  title: string;
  subtitle: string;
  formTitle: string;
  submitButton: string;
  successMessage: string;
  fields: {
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    phone: { label: string; placeholder: string };
    message: { label: string; placeholder: string };
  };
  infoTitle: string;
  info: {
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
  };
}

export interface FooterDictionary {
  aboutTitle: string;
  aboutDescription: string;
  quickLinksTitle: string;
  servicesTitle: string;
  contactTitle: string;
  rights: string;
  quickLinks: Array<{ label: string; href: string }>;
  services: string[];
  contact: {
    address: string;
    phone: string;
    email: string;
  };
}

export interface MetadataDictionary {
  title: string;
  description: string;
  keywords: string[];
  authors: string;
  openGraph: {
    title: string;
    description: string;
  };
}

export interface Dictionary {
  locale: Locale;
  navigation: NavigationDictionary;
  hero: HeroDictionary;
  about: AboutDictionary;
  rooms: RoomsSectionDictionary;
  roomsData: RoomDictionaryItem[];
  amenities: AmenitiesDictionary;
  gallery: GalleryDictionary;
  contact: ContactDictionary;
  footer: FooterDictionary;
  bookingModal: BookingFormDictionary;
  metadata: MetadataDictionary;
  roomsPage: {
    bookingTitle: string;
    filterGuestsLabel: string;
    filterCheckInLabel: string;
    filterCheckOutLabel: string;
    searchButton: string;
    validationMessage: string;
    loadingFallback: string;
  };
}

const dictionaries: Record<Locale, Dictionary> = {
  uz: {
    locale: "uz",
    navigation: {
      home: "Bosh sahifa",
      about: "Biz haqimizda",
      rooms: "Xonalar",
      amenities: "Xizmatlar",
      gallery: "Galereya",
      contact: "Aloqa",
      book: "Bron qilish",
      bookShort: "Bron",
      languagesLabel: "Til",
      languageNames: {
        uz: "O'zbek",
        ru: "Rus",
        en: "Ingliz",
      },
    },
    hero: {
      title: "Ravan Hotel",
      subtitle: "Sizning qulay va zamonaviy dam olish maskaningiz",
      description: "Biz sizga eng yaxshi xizmatni taklif qilamiz",
      bookingTitle: "Xonani bron qilish",
      checkIn: "Kirish sanasi",
      checkOut: "Chiqish sanasi",
      guests: "Mehmonlar soni",
      search: "Qidirish",
      searchAlert: "Iltimos, kirish va chiqish sanalarini tanlang",
      guestsNoun: {
        singular: "mehmon",
        plural: "mehmon",
      },
    },
    about: {
      title: "Biz haqimizda",
      descriptionOne:
        "Ravan Hotel - bu sizning qulay va zamonaviy dam olish maskaningiz. Biz mehmonlarimizga eng yaxshi xizmatni taqdim etish uchun har kuni ishlaymiz.",
      descriptionTwo:
        "Bizning mehmonxonamiz zamonaviy dizayn, qulay xonalar va professional xodimlar bilan ajralib turadi. Har bir mehmon bizning oilamizning bir qismidir.",
      features: [
        { title: "Zamonaviy dizayn", subtitle: "Eng so'nggi dizayn va qulaylik" },
        { title: "24/7 xizmat", subtitle: "Har doim sizning xizmatingizda" },
        { title: "Xavfsizlik", subtitle: "Kafolatli xavfsizlik tizimi" },
        { title: "Qulaylik", subtitle: "Sizning qulayligingiz uchun" },
      ],
    },
    rooms: {
      sectionTitle: "Xonalarimiz",
      sectionSubtitle:
        "Bizning xonalarimiz zamonaviy dizayn va barcha qulayliklar bilan jihozlangan",
      filterApplied: "Filtr qo'llandi:",
      filterDateRangeTemplate: "({checkIn} - {checkOut})",
      filterGuestsTemplate: "{label} uchun mos xonalar",
      noResultsTitle: "Sizning filter shartlaringizga mos xona topilmadi.",
      noResultsSubtitle: "Iltimos, boshqa filter parametrlarini tanlang.",
      detailsHeader: "Xona tafsilotlari:",
      detailsBedsLabel: "Yotoqlar",
      amenitiesLabel: "Qulayliklar:",
      guestsLabelTemplate: "{count} tagacha joy",
      sizeLabel: "Maydoni",
      roomsCountLabelTemplate: "{count} xona",
      priceLabel: "Kunlik narx",
      priceSuffix: "/kecha",
      popularBadge: "Eng ko'p tanlangan",
      expandAriaLabel: {
        expand: "Kengaytirish",
        collapse: "Yig'ish",
      },
      bookCta: "Bron qilish",
    },
    roomsData: [
      {
        id: 1,
        title: "2 TA ALOHIDA KARAVOTLI STANDART XONA",
        description:
          "Qulay va zamonaviy dizaynli standart xona. Ikki alohida karavot bilan jihozlangan. Barcha zaruriy qulayliklar bilan ta'minlangan.",
        price: 150,
        size: "24 m²",
        beds: "2 ta alohida karavot",
        guests: 2,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        ],
        amenities: ["Wi-Fi", "TV", "Konditsioner", "Mini bar", "Dush"],
        roomsCount: 1,
      },
      {
        id: 2,
        title: "STANDART IKKI KISHILIK XONA",
        description:
          "Keng va hashamatli ikki kishilik xona. Katta yotoq va barcha qulayliklar bilan jihozlangan.",
        price: 200,
        size: "30 m²",
        beds: "1 kattalar uchun yotoq",
        guests: 2,
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        ],
        amenities: ["Wi-Fi", "TV", "Konditsioner", "Mini bar", "Balkon"],
        roomsCount: 1,
      },
      {
        id: 3,
        title: "YAXSHILANGAN UCH KISHILIK",
        description:
          "Keng va qulay uch kishilik xona. Yashash va dam olish joylari bilan jihozlangan.",
        price: 280,
        size: "31 m²",
        beds: "1 kattalar uchun yotoq + divan",
        guests: 3,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        ],
        amenities: [
          "Wi-Fi",
          "TV",
          "Konditsioner",
          "Mini bar",
          "Balkon",
          "Yashash joyi",
        ],
        roomsCount: 1,
      },
      {
        id: 4,
        title: "SUITE",
        description:
          "Eng hashamatli suite xona. Alohida yashash va ish joylari, chiroyli manzara va barcha premium qulayliklar.",
        price: 400,
        size: "31 m²",
        beds: "1 kattalar uchun yotoq",
        guests: 3,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        ],
        amenities: [
          "Wi-Fi",
          "TV",
          "Konditsioner",
          "Mini bar",
          "Balkon",
          "Jakuzi",
          "Alohida yashash joyi",
          "Premium xizmatlar",
        ],
        isPopular: true,
        roomsCount: 1,
      },
    ],
    amenities: {
      title: "Xizmatlar va qulayliklar",
      subtitle: "Bizning mehmonxonamizda sizga barcha qulayliklar taqdim etiladi",
      stats: [
        { value: "100+", label: "Xona" },
        { value: "5★", label: "Sifat bahosi" },
        { value: "10+", label: "Yillik tajriba" },
      ],
      items: [
        { icon: "🍽️", title: "Restoran", description: "Zamonaviy va mazali taomlar" },
        { icon: "🏊", title: "Basseyn", description: "Ochiq va yopiq basseynlar" },
        { icon: "💆", title: "Spa va massaj", description: "Dam olish va tiklanish uchun" },
        { icon: "🏋️", title: "Fitnes markazi", description: "Zamonaviy jihozlangan sport zal" },
        { icon: "🚗", title: "Avtoturargoh", description: "Xavfsiz va bepul parking" },
        { icon: "📶", title: "Wi-Fi", description: "Tezkor bepul internet" },
        { icon: "🎤", title: "Konferents zal", description: "Tadbirlar uchun mos zallar" },
        { icon: "🛎️", title: "24/7 resepsiya", description: "Har doim xizmat ko'rsatish" },
      ],
    },
    gallery: {
      title: "Galereya",
      subtitle: "Mehmonxonamizdan lavhalar",
      viewAllButton: "Barcha rasmlarni ko'rish",
      categoryLabels: {
        interior: "Interyer",
        rooms: "Xonalar",
        amenities: "Qulayliklar",
      },
      modalCloseLabel: "Yopish",
    },
    contact: {
      title: "Biz bilan bog'laning",
      subtitle: "Savollaringiz yoki takliflaringiz bo'lsa, bizga yozing",
      formTitle: "Xabar yuborish",
      submitButton: "Yuborish",
      successMessage: "Xabaringiz yuborildi! Tez orada siz bilan bog'lanamiz.",
      fields: {
        name: { label: "Ism", placeholder: "Ismingizni kiriting" },
        email: { label: "Email", placeholder: "Email manzilingizni kiriting" },
        phone: { label: "Telefon", placeholder: "Telefon raqamingizni kiriting" },
        message: { label: "Xabar", placeholder: "Xabaringizni kiriting" },
      },
      infoTitle: "Aloqa ma'lumotlari",
      info: {
        addressLabel: "Manzil",
        addressValue: "Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi, 123-uy",
        phoneLabel: "Telefon",
        phoneValue: "+998 71 123 45 67\n+998 90 123 45 67",
        emailLabel: "Email",
        emailValue: "info@carvonhotel.uz\nbooking@carvonhotel.uz",
      },
    },
    footer: {
      aboutTitle: "Ravan Hotel",
      aboutDescription: "Sizning qulay va zamonaviy dam olish maskaningiz. Biz sizga eng yaxshi xizmatni taklif qilamiz.",
      quickLinksTitle: "Tezkor havolalar",
      servicesTitle: "Xizmatlar",
      contactTitle: "Aloqa",
      rights: "Barcha huquqlar himoyalangan.",
      quickLinks: [
        { label: "Bosh sahifa", href: "#home" },
        { label: "Biz haqimizda", href: "#about" },
        { label: "Xonalar", href: "#rooms" },
        { label: "Xizmatlar", href: "#amenities" },
        { label: "Aloqa", href: "#contact" },
      ],
      services: [
        "Restoran",
        "Basseyn",
        "Spa va massaj",
        "Fitnes markazi",
        "Konferents zal",
      ],
      contact: {
        address: "Toshkent shahri, Yunusobod tumani",
        phone: "+998 71 123 45 67",
        email: "info@carvonhotel.uz",
      },
    },
    bookingModal: {
      title: "Bron qilish",
      checkInLabel: "Kirish sanasi",
      checkOutLabel: "Chiqish sanasi",
      guestsLabel: "Mehmonlar soni",
      roomTypeLabel: "Xona turi",
      selectRoomPlaceholder: "Xona tanlang",
      firstNameLabel: "Ism",
      lastNameLabel: "Familiya",
      emailLabel: "Email",
      phoneLabel: "Telefon",
      specialRequestsLabel: "Qo'shimcha so'rovlar",
      specialRequestsPlaceholder: "Qo'shimcha xohish va takliflar...",
      cancel: "Bekor qilish",
      submit: "Bron qilish",
      submitting: "Yuborilmoqda...",
      successTitle: "Bron qilish so'rovi yuborildi",
      successMessage:
        "Ma'lumotlaringiz telegram botga muvaffaqiyatli jo'natildi. Tez orada operatorimiz siz bilan bog'lanadi.",
      successCta: "Davom etish",
      closeAriaLabel: "Yopish",
      summary: {
        nightsLabel: "Kechalar soni",
        nightlyRateLabel: "Kunlik narx",
        totalLabel: "Jami summa",
      },
      validation: {
        missingCheckIn: "Kirish sanasini tanlang",
        pastCheckIn: "Kirish sanasi bugundan keyin bo'lishi kerak",
        missingCheckOut: "Chiqish sanasini tanlang",
        invalidCheckOut: "Chiqish sanasi kirish sanasidan keyin bo'lishi kerak",
        missingRoomType: "Xona turini tanlang",
        missingFirstName: "Ismingizni kiriting",
        missingLastName: "Familiyangizni kiriting",
        emailOrPhoneRequired: "Email yoki telefon raqamini kiriting",
        invalidEmail: "To'g'ri email manzilini kiriting",
        invalidPhone: "To'g'ri telefon raqamini kiriting",
        guestsOutOfRange: "Mehmonlar soni 1 dan {max} gacha bo'lishi kerak",
      },
      alerts: {
        submissionError:
          "Ma'lumotlarni yuborishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.",
      },
      units: {
        nights: {
          one: "{count} kecha",
          few: "{count} kecha",
          many: "{count} kecha",
          other: "{count} kecha",
        },
        guests: {
          one: "{count} mehmon",
          few: "{count} mehmon",
          many: "{count} mehmon",
          other: "{count} mehmon",
        },
        pricePerNightSuffix: "/kecha",
      },
    },
    metadata: {
      title: "Ravan Hotel - Zamonaviy va qulay mehmonxona",
      description:
        "Ravan Hotel - sizning qulay va zamonaviy dam olish maskaningiz. Biz sizga eng yaxshi xizmatni taklif qilamiz.",
      keywords: ["mehmonxona", "hotel", "carvon", "booking", "uzbekistan"],
      authors: "Ravan Hotel",
      openGraph: {
        title: "Ravan Hotel",
        description: "Zamonaviy va qulay mehmonxona",
      },
    },
    roomsPage: {
      bookingTitle: "Xonani bron qilish",
      filterGuestsLabel: "Mehmonlar soni",
      filterCheckInLabel: "Kirish sanasi",
      filterCheckOutLabel: "Chiqish sanasi",
      searchButton: "Qidirish",
      validationMessage: "Iltimos, kirish va chiqish sanalarini tanlang",
      loadingFallback: "Ma'lumotlar yuklanmoqda...",
    },
  },
  ru: {
    locale: "ru",
    navigation: {
      home: "Главная",
      about: "О нас",
      rooms: "Номера",
      amenities: "Услуги",
      gallery: "Галерея",
      contact: "Контакты",
      book: "Бронировать",
      bookShort: "Бронь",
      languagesLabel: "Язык",
      languageNames: {
        uz: "Узбекский",
        ru: "Русский",
        en: "Английский",
      },
    },
    hero: {
      title: "Ravan Hotel",
      subtitle: "Ваш современный и уютный дом вдали от дома",
      description: "Мы предлагаем вам сервис на высшем уровне",
      bookingTitle: "Забронировать номер",
      checkIn: "Дата заезда",
      checkOut: "Дата выезда",
      guests: "Количество гостей",
      search: "Поиск",
      searchAlert: "Пожалуйста, выберите даты заезда и выезда",
      guestsNoun: {
        singular: "гость",
        plural: "гостей",
      },
    },
    about: {
      title: "О нашем отеле",
      descriptionOne:
        "Ravan Hotel — ваше современное и комфортное место для отдыха. Мы ежедневно работаем над тем, чтобы предоставить гостям лучший сервис.",
      descriptionTwo:
        "Наш отель отличается стильным дизайном, уютными номерами и профессиональной командой. Каждый гость для нас — часть семьи.",
      features: [
        { title: "Современный дизайн", subtitle: "Актуальный стиль и комфорт" },
        { title: "Сервис 24/7", subtitle: "Всегда к вашим услугам" },
        { title: "Безопасность", subtitle: "Надежная система безопасности" },
        { title: "Уют", subtitle: "Все для вашего удобства" },
      ],
    },
    rooms: {
      sectionTitle: "Наши номера",
      sectionSubtitle:
        "Номера оборудованы современным дизайном и всеми необходимыми удобствами",
      filterApplied: "Применен фильтр:",
      filterDateRangeTemplate: "({checkIn} - {checkOut})",
      filterGuestsTemplate: "Подходящие номера для {label}",
      noResultsTitle: "По вашему запросу номера не найдены.",
      noResultsSubtitle: "Пожалуйста, измените параметры фильтра.",
      detailsHeader: "Подробности номера:",
      detailsBedsLabel: "Спальные места",
      amenitiesLabel: "Удобства:",
      guestsLabelTemplate: "До {count} гостей",
      sizeLabel: "Площадь",
      roomsCountLabelTemplate: "{count} номер",
      priceLabel: "Цена за ночь",
      priceSuffix: "/ночь",
      popularBadge: "Популярный выбор",
      expandAriaLabel: {
        expand: "Развернуть",
        collapse: "Свернуть",
      },
      bookCta: "Бронировать",
    },
    roomsData: [
      {
        id: 1,
        title: "СТАНДАРТ С ДВУМЯ КРОВАТЯМИ",
        description:
          "Уютный стандартный номер с современным дизайном и двумя отдельными кроватями. Оснащен всеми необходимыми удобствами.",
        price: 150,
        size: "24 м²",
        beds: "2 отдельные кровати",
        guests: 2,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        ],
        amenities: ["Wi-Fi", "TV", "Кондиционер", "Мини-бар", "Душ"],
        roomsCount: 1,
      },
      {
        id: 2,
        title: "СТАНДАРТ С КРОВАТЬЮ KING",
        description:
          "Просторный и элегантный номер с большой двуспальной кроватью и полным набором удобств.",
        price: 200,
        size: "30 м²",
        beds: "1 двуспальная кровать",
        guests: 2,
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        ],
        amenities: ["Wi-Fi", "TV", "Кондиционер", "Мини-бар", "Балкон"],
        roomsCount: 1,
      },
      {
        id: 3,
        title: "УЛУЧШЕННЫЙ НА ТРОИХ",
        description:
          "Просторный номер для троих с зонами для отдыха и работы. Отличный выбор для семей.",
        price: 280,
        size: "31 м²",
        beds: "1 двуспальная кровать + диван",
        guests: 3,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        ],
        amenities: [
          "Wi-Fi",
          "TV",
          "Кондиционер",
          "Мини-бар",
          "Балкон",
          "Гостиная зона",
        ],
        roomsCount: 1,
      },
      {
        id: 4,
        title: "ЛЮКС",
        description:
          "Наш самый роскошный номер с отдельной гостиной, рабочей зоной и панорамным видом. Полный набор премиум-удобств.",
        price: 400,
        size: "31 м²",
        beds: "1 двуспальная кровать",
        guests: 3,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        ],
        amenities: [
          "Wi-Fi",
          "TV",
          "Кондиционер",
          "Мини-бар",
          "Балкон",
          "Джакузи",
          "Гостиная",
          "Премиум сервис",
        ],
        isPopular: true,
        roomsCount: 1,
      },
    ],
    amenities: {
      title: "Услуги и удобства",
      subtitle: "В нашем отеле вы найдете все необходимое для комфортного проживания",
      stats: [
        { value: "100+", label: "Номеров" },
        { value: "5★", label: "Рейтинг сервиса" },
        { value: "10+", label: "Лет опыта" },
      ],
      items: [
        { icon: "🍽️", title: "Ресторан", description: "Современная кухня и изысканные блюда" },
        { icon: "🏊", title: "Бассейны", description: "Открытый и крытый бассейны" },
        { icon: "💆", title: "Спа и массаж", description: "Отдых и восстановление" },
        { icon: "🏋️", title: "Фитнес-центр", description: "Оснащенный тренажерный зал" },
        { icon: "🚗", title: "Парковка", description: "Безопасная и удобная стоянка" },
        { icon: "📶", title: "Wi-Fi", description: "Быстрый бесплатный интернет" },
        { icon: "🎤", title: "Конференц-залы", description: "Пространства для мероприятий" },
        { icon: "🛎️", title: "Ресепшн 24/7", description: "Поддержка в любое время" },
      ],
    },
    gallery: {
      title: "Галерея",
      subtitle: "Фотографии нашего отеля",
      viewAllButton: "Смотреть все фото",
      categoryLabels: {
        interior: "Интерьер",
        rooms: "Номера",
        amenities: "Услуги",
      },
      modalCloseLabel: "Закрыть",
    },
    contact: {
      title: "Свяжитесь с нами",
      subtitle: "Если у вас есть вопросы или предложения, напишите нам",
      formTitle: "Отправить сообщение",
      submitButton: "Отправить",
      successMessage: "Ваше сообщение отправлено! Мы свяжемся с вами в ближайшее время.",
      fields: {
        name: { label: "Имя", placeholder: "Введите ваше имя" },
        email: { label: "Email", placeholder: "Введите ваш email" },
        phone: { label: "Телефон", placeholder: "Введите ваш номер" },
        message: { label: "Сообщение", placeholder: "Введите ваше сообщение" },
      },
      infoTitle: "Контактная информация",
      info: {
        addressLabel: "Адрес",
        addressValue: "г. Ташкент, Юнусабадский район, ул. Амир Темур, 123",
        phoneLabel: "Телефоны",
        phoneValue: "+998 71 123 45 67\n+998 90 123 45 67",
        emailLabel: "Email",
        emailValue: "info@carvonhotel.uz\nbooking@carvonhotel.uz",
      },
    },
    footer: {
      aboutTitle: "Ravan Hotel",
      aboutDescription: "Ваш современный и уютный отель. Мы предлагаем сервис на высшем уровне.",
      quickLinksTitle: "Быстрые ссылки",
      servicesTitle: "Услуги",
      contactTitle: "Контакты",
      rights: "Все права защищены.",
      quickLinks: [
        { label: "Главная", href: "#home" },
        { label: "О нас", href: "#about" },
        { label: "Номера", href: "#rooms" },
        { label: "Услуги", href: "#amenities" },
        { label: "Контакты", href: "#contact" },
      ],
      services: [
        "Ресторан",
        "Бассейн",
        "Спа и массаж",
        "Фитнес-центр",
        "Конференц-зал",
      ],
      contact: {
        address: "г. Ташкент, Юнусабадский район",
        phone: "+998 71 123 45 67",
        email: "info@carvonhotel.uz",
      },
    },
    bookingModal: {
      title: "Бронирование",
      checkInLabel: "Дата заезда",
      checkOutLabel: "Дата выезда",
      guestsLabel: "Количество гостей",
      roomTypeLabel: "Тип номера",
      selectRoomPlaceholder: "Выберите номер",
      firstNameLabel: "Имя",
      lastNameLabel: "Фамилия",
      emailLabel: "Email",
      phoneLabel: "Телефон",
      specialRequestsLabel: "Дополнительные пожелания",
      specialRequestsPlaceholder: "Напишите ваши пожелания...",
      cancel: "Отменить",
      submit: "Бронировать",
      submitting: "Отправка...",
      successTitle: "Запрос на бронирование отправлен",
      successMessage:
        "Ваши данные успешно отправлены в Telegram-бот. Наш оператор свяжется с вами в ближайшее время.",
      successCta: "Продолжить",
      closeAriaLabel: "Закрыть",
      summary: {
        nightsLabel: "Количество ночей",
        nightlyRateLabel: "Цена за ночь",
        totalLabel: "Итоговая сумма",
      },
      validation: {
        missingCheckIn: "Выберите дату заезда",
        pastCheckIn: "Дата заезда должна быть позже сегодняшнего дня",
        missingCheckOut: "Выберите дату выезда",
        invalidCheckOut: "Дата выезда должна быть позже даты заезда",
        missingRoomType: "Выберите тип номера",
        missingFirstName: "Введите ваше имя",
        missingLastName: "Введите вашу фамилию",
        emailOrPhoneRequired: "Укажите email или номер телефона",
        invalidEmail: "Введите корректный email",
        invalidPhone: "Введите корректный номер телефона",
        guestsOutOfRange: "Количество гостей должно быть от 1 до {max}",
      },
      alerts: {
        submissionError:
          "Произошла ошибка при отправке данных. Пожалуйста, попробуйте еще раз.",
      },
      units: {
        nights: {
          one: "{count} ночь",
          few: "{count} ночи",
          many: "{count} ночей",
          other: "{count} ночей",
        },
        guests: {
          one: "{count} гость",
          few: "{count} гостя",
          many: "{count} гостей",
          other: "{count} гостей",
        },
        pricePerNightSuffix: "/ночь",
      },
    },
    metadata: {
      title: "Ravan Hotel — современный и комфортный отель",
      description:
        "Ravan Hotel — современный отель с высоким уровнем сервиса в Узбекистане. Забронируйте номер онлайн.",
      keywords: ["отель", "гостиница", "карвон", "бронирование", "ташкент"],
      authors: "Ravan Hotel",
      openGraph: {
        title: "Ravan Hotel",
        description: "Современный и комфортный отель",
      },
    },
    roomsPage: {
      bookingTitle: "Забронировать номер",
      filterGuestsLabel: "Количество гостей",
      filterCheckInLabel: "Дата заезда",
      filterCheckOutLabel: "Дата выезда",
      searchButton: "Поиск",
      validationMessage: "Пожалуйста, выберите даты заезда и выезда",
      loadingFallback: "Загрузка данных...",
    },
  },
  en: {
    locale: "en",
    navigation: {
      home: "Home",
      about: "About",
      rooms: "Rooms",
      amenities: "Amenities",
      gallery: "Gallery",
      contact: "Contact",
      book: "Book Now",
      bookShort: "Book",
      languagesLabel: "Language",
      languageNames: {
        uz: "Uzbek",
        ru: "Russian",
        en: "English",
      },
    },
    hero: {
      title: "Ravan Hotel",
      subtitle: "Your modern and comfortable escape",
      description: "We deliver the highest level of service for your stay",
      bookingTitle: "Book Your Room",
      checkIn: "Check-in",
      checkOut: "Check-out",
      guests: "Guests",
      search: "Search",
      searchAlert: "Please select check-in and check-out dates",
      guestsNoun: {
        singular: "guest",
        plural: "guests",
      },
    },
    about: {
      title: "About Us",
      descriptionOne:
        "Ravan Hotel is your modern and comfortable destination. Every day we strive to deliver the best possible experience for our guests.",
      descriptionTwo:
        "Our hotel stands out with contemporary design, cozy rooms, and a professional team. Every guest becomes part of our family.",
      features: [
        { title: "Modern design", subtitle: "Fresh style and comfort" },
        { title: "Service 24/7", subtitle: "At your service anytime" },
        { title: "Security", subtitle: "Reliable protection for peace of mind" },
        { title: "Comfort", subtitle: "Designed around your needs" },
      ],
    },
    rooms: {
      sectionTitle: "Our Rooms",
      sectionSubtitle:
        "Each room combines contemporary design with thoughtful amenities",
      filterApplied: "Filter applied:",
      filterDateRangeTemplate: "({checkIn} – {checkOut})",
      filterGuestsTemplate: "Options for {label}",
      noResultsTitle: "No rooms match your current filters.",
      noResultsSubtitle: "Please adjust your search criteria and try again.",
      detailsHeader: "Room details:",
      detailsBedsLabel: "Sleeping arrangements",
      amenitiesLabel: "Amenities:",
      guestsLabelTemplate: "Up to {count} guests",
      sizeLabel: "Size",
      roomsCountLabelTemplate: "{count} room",
      priceLabel: "Rate per night",
      priceSuffix: "/night",
      popularBadge: "Most popular",
      expandAriaLabel: {
        expand: "Expand",
        collapse: "Collapse",
      },
      bookCta: "Book now",
    },
    roomsData: [
      {
        id: 1,
        title: "STANDARD TWIN ROOM",
        description:
          "A cozy standard room with a modern touch and two separate beds. Equipped with everything you need for a comfortable stay.",
        price: 150,
        size: "24 m²",
        beds: "2 single beds",
        guests: 2,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        ],
        amenities: ["Wi-Fi", "TV", "Air conditioning", "Mini-bar", "Shower"],
        roomsCount: 1,
      },
      {
        id: 2,
        title: "STANDARD KING ROOM",
        description:
          "A spacious double room with a king-size bed and a full range of amenities for a restful stay.",
        price: 200,
        size: "30 m²",
        beds: "1 king-size bed",
        guests: 2,
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        ],
        amenities: ["Wi-Fi", "TV", "Air conditioning", "Mini-bar", "Balcony"],
        roomsCount: 1,
      },
      {
        id: 3,
        title: "DELUXE TRIPLE ROOM",
        description:
          "A generous triple room featuring dedicated areas for relaxing and working. Ideal for families or extended stays.",
        price: 280,
        size: "31 m²",
        beds: "1 queen bed + sofa",
        guests: 3,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        ],
        amenities: [
          "Wi-Fi",
          "TV",
          "Air conditioning",
          "Mini-bar",
          "Balcony",
          "Lounge area",
        ],
        roomsCount: 1,
      },
      {
        id: 4,
        title: "SIGNATURE SUITE",
        description:
          "Our most exclusive suite with separate living and working zones, scenic views, and premium amenities.",
        price: 400,
        size: "31 m²",
        beds: "1 king-size bed",
        guests: 3,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        images: [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        ],
        amenities: [
          "Wi-Fi",
          "TV",
          "Air conditioning",
          "Mini-bar",
          "Balcony",
          "Jacuzzi",
          "Separate living area",
          "Premium services",
        ],
        isPopular: true,
        roomsCount: 1,
      },
    ],
    amenities: {
      title: "Amenities & Services",
      subtitle: "Everything you need for a memorable stay",
      stats: [
        { value: "100+", label: "Rooms" },
        { value: "5★", label: "Service rating" },
        { value: "10+", label: "Years of excellence" },
      ],
      items: [
        { icon: "🍽️", title: "Restaurant", description: "Modern cuisine with signature dishes" },
        { icon: "🏊", title: "Pools", description: "Indoor and outdoor swimming pools" },
        { icon: "💆", title: "Spa & massage", description: "Relax, recharge, and rejuvenate" },
        { icon: "🏋️", title: "Fitness center", description: "Fully equipped gym" },
        { icon: "🚗", title: "Parking", description: "Secure complimentary parking" },
        { icon: "📶", title: "Wi-Fi", description: "High-speed complimentary internet" },
        { icon: "🎤", title: "Conference halls", description: "Spaces tailored for events" },
        { icon: "🛎️", title: "Reception 24/7", description: "Assistance around the clock" },
      ],
    },
    gallery: {
      title: "Gallery",
      subtitle: "A glimpse into the Ravan Hotel experience",
      viewAllButton: "View all photos",
      categoryLabels: {
        interior: "Interior",
        rooms: "Rooms",
        amenities: "Amenities",
      },
      modalCloseLabel: "Close",
    },
    contact: {
      title: "Get in touch",
      subtitle: "Have questions or ideas? We’d love to hear from you.",
      formTitle: "Send a message",
      submitButton: "Send",
      successMessage: "Your message has been sent! We will contact you shortly.",
      fields: {
        name: { label: "Name", placeholder: "Enter your name" },
        email: { label: "Email", placeholder: "Enter your email" },
        phone: { label: "Phone", placeholder: "Enter your phone number" },
        message: { label: "Message", placeholder: "Write your message" },
      },
      infoTitle: "Contact details",
      info: {
        addressLabel: "Address",
        addressValue: "Tashkent, Yunusobod district, Amir Temur street, 123",
        phoneLabel: "Phone",
        phoneValue: "+998 71 123 45 67\n+998 90 123 45 67",
        emailLabel: "Email",
        emailValue: "info@carvonhotel.uz\nbooking@carvonhotel.uz",
      },
    },
    footer: {
      aboutTitle: "Ravan Hotel",
      aboutDescription: "Your modern and comfortable hotel in Uzbekistan. We’re committed to exceptional service.",
      quickLinksTitle: "Quick links",
      servicesTitle: "Services",
      contactTitle: "Contact",
      rights: "All rights reserved.",
      quickLinks: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Rooms", href: "#rooms" },
        { label: "Amenities", href: "#amenities" },
        { label: "Contact", href: "#contact" },
      ],
      services: [
        "Restaurant",
        "Pool",
        "Spa & massage",
        "Fitness center",
        "Conference hall",
      ],
      contact: {
        address: "Tashkent, Yunusobod district",
        phone: "+998 71 123 45 67",
        email: "info@carvonhotel.uz",
      },
    },
    bookingModal: {
      title: "Booking",
      checkInLabel: "Check-in",
      checkOutLabel: "Check-out",
      guestsLabel: "Guests",
      roomTypeLabel: "Room type",
      selectRoomPlaceholder: "Select a room",
      firstNameLabel: "First name",
      lastNameLabel: "Last name",
      emailLabel: "Email",
      phoneLabel: "Phone",
      specialRequestsLabel: "Special requests",
      specialRequestsPlaceholder: "Share your preferences...",
      cancel: "Cancel",
      submit: "Book now",
      submitting: "Submitting...",
      successTitle: "Booking request sent",
      successMessage:
        "Your details have been delivered to our Telegram bot. Our team will reach out shortly.",
      successCta: "Continue",
      closeAriaLabel: "Close",
      summary: {
        nightsLabel: "Number of nights",
        nightlyRateLabel: "Nightly rate",
        totalLabel: "Total",
      },
      validation: {
        missingCheckIn: "Select a check-in date",
        pastCheckIn: "Check-in must be later than today",
        missingCheckOut: "Select a check-out date",
        invalidCheckOut: "Check-out must be later than check-in",
        missingRoomType: "Choose a room type",
        missingFirstName: "Enter your first name",
        missingLastName: "Enter your last name",
        emailOrPhoneRequired: "Provide either an email or phone number",
        invalidEmail: "Enter a valid email address",
        invalidPhone: "Enter a valid phone number",
        guestsOutOfRange: "Guests must be between 1 and {max}",
      },
      alerts: {
        submissionError:
          "Something went wrong while sending your details. Please try again.",
      },
      units: {
        nights: {
          one: "{count} night",
          few: "{count} nights",
          many: "{count} nights",
          other: "{count} nights",
        },
        guests: {
          one: "{count} guest",
          few: "{count} guests",
          many: "{count} guests",
          other: "{count} guests",
        },
        pricePerNightSuffix: "/night",
      },
    },
    metadata: {
      title: "Ravan Hotel — modern comfort in Uzbekistan",
      description:
        "Discover Ravan Hotel, a modern destination offering premium hospitality in Uzbekistan. Book your stay online.",
      keywords: ["hotel", "carvon", "booking", "uzbekistan", "hospitality"],
      authors: "Ravan Hotel",
      openGraph: {
        title: "Ravan Hotel",
        description: "Modern comfort in the heart of Uzbekistan",
      },
    },
    roomsPage: {
      bookingTitle: "Book a room",
      filterGuestsLabel: "Guests",
      filterCheckInLabel: "Check-in",
      filterCheckOutLabel: "Check-out",
      searchButton: "Search",
      validationMessage: "Please select both check-in and check-out dates",
      loadingFallback: "Loading rooms...",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

