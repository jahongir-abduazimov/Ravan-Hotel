import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TranslationProvider } from "@/providers/TranslationProvider";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{
    locale?: string;
  }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const resolvedParams = (await params) ?? {};
  const requestedLocale = resolvedParams.locale ?? defaultLocale;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const dictionary = getDictionary(locale);

  return {
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    keywords: dictionary.metadata.keywords,
    authors: [{ name: dictionary.metadata.authors }],
    openGraph: {
      title: dictionary.metadata.openGraph.title,
      description: dictionary.metadata.openGraph.description,
      type: "website",
    },
    alternates: {
      languages: locales.reduce<Record<string, string>>((acc, currentLocale) => {
        acc[currentLocale] = `/${currentLocale}`;
        return acc;
      }, {}),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const resolvedParams = (await params) ?? {};
  const requestedLocale = resolvedParams.locale ?? defaultLocale;

  if (!isLocale(requestedLocale)) {
    notFound();
  }

  const locale: Locale = requestedLocale;
  const dictionary = getDictionary(locale);

  return (
    <TranslationProvider locale={locale} dictionary={dictionary}>
      {children}
    </TranslationProvider>
  );
}

