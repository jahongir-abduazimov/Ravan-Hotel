import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";

function parseAcceptLanguage(value: string | null): Locale {
  if (!value) {
    return defaultLocale;
  }

  const languageRanges = value.split(",").map((part) => part.trim());
  const supported = new Set<Locale>(locales);

  for (const range of languageRanges) {
    const [language] = range.split(";");
    const normalized = language.toLowerCase();

    if (supported.has(normalized as Locale)) {
      return normalized as Locale;
    }

    const primary = normalized.split("-")[0];
    if (supported.has(primary as Locale)) {
      return primary as Locale;
    }
  }

  return defaultLocale;
}

export default async function RootPage() {
  const headerList = await headers();
  const acceptLanguage = headerList.get("accept-language");
  const targetLocale = parseAcceptLanguage(acceptLanguage);

  redirect(`/${targetLocale}`);
}

