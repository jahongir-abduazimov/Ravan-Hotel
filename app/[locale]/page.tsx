import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Rooms from '@/components/Rooms';
import Amenities from '@/components/Amenities';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LocalGuide from '@/components/LocalGuide';
import Faq from '@/components/Faq';
import { SeoStructuredData } from '@/components/SeoStructuredData';
import { defaultLocale, isLocale, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { notFound } from 'next/navigation';

interface LocalizedHomePageProps {
  params: Promise<{
    locale?: string;
  }>;
}

export default async function LocalizedHomePage({ params }: LocalizedHomePageProps) {
  const resolvedParams = await params;
  const requestedLocale = resolvedParams.locale ?? defaultLocale;

  if (!isLocale(requestedLocale)) {
    notFound();
  }

  const locale: Locale = requestedLocale;
  const dictionary = getDictionary(locale);

  return (
    <>
      <SeoStructuredData dictionary={dictionary} locale={locale} page="home" />
      <main className="relative min-h-screen bg-white">
        <Header />
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        {/* <LocalGuide /> */}
        <Gallery />
        <Faq />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
