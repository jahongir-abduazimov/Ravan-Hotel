"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { useTranslation } from "@/providers/TranslationProvider";
import { replaceLocaleInPath } from "@/lib/i18n/routing";

interface LanguageSwitcherProps {
  variant?: "desktop" | "mobile";
  onSelect?: () => void;
  align?: "left" | "right";
}

function LanguageSwitcherSkeleton({ variant = "desktop" }: Pick<LanguageSwitcherProps, "variant">) {
  if (variant === "mobile") {
    return <div className="h-10 w-full rounded-lg bg-gray-200 animate-pulse" />;
  }
  return <div className="h-9 w-28 rounded-full bg-gray-200/80 animate-pulse" />;
}

function LanguageSwitcherContent({
  variant = "desktop",
  onSelect,
  align = "right",
}: LanguageSwitcherProps) {
  const { locale, dictionary } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const languageOptions = useMemo(
    () =>
      locales.map((entry) => ({
        value: entry,
        label: dictionary.navigation.languageNames[entry],
      })),
    [dictionary.navigation.languageNames],
  );

  const closeMenu = useCallback(() => setIsOpen(false), []);

  const handleLocaleChange = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) {
        closeMenu();
        onSelect?.();
        return;
      }

      const targetPath = replaceLocaleInPath(pathname ?? `/${locale}`, nextLocale);
      const query = searchParams?.toString();
      const hash = typeof window !== "undefined" ? window.location.hash : "";

      router.push(`${targetPath}${query ? `?${query}` : ""}${hash ?? ""}`);
      closeMenu();
      onSelect?.();
    },
    [closeMenu, locale, onSelect, pathname, router, searchParams],
  );

  useEffect(() => {
    if (!isOpen || variant !== "desktop") {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        toggleRef.current &&
        menuRef.current &&
        !toggleRef.current.contains(target) &&
        !menuRef.current.contains(target)
      ) {
        closeMenu();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeMenu, isOpen, variant]);

  if (variant === "mobile") {
    return (
      <div className="flex flex-col gap-2">
        <label className="block text-xs font-semibold text-gray-500">
          {dictionary.navigation.languagesLabel}
        </label>
        <select
          value={locale}
          onChange={(event) => handleLocaleChange(event.target.value as Locale)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#F89100]"
        >
          {languageOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex items-center gap-2 rounded-full border border-gray-200 bg-white/90 px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:border-[#F89100] hover:text-[#F89100] focus:outline-none focus:ring-2 focus:ring-[#F89100]"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span role="img" aria-hidden="true">
          🌐
        </span>
        <span>{dictionary.navigation.languageNames[locale]}</span>
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          className={`absolute ${align === "right" ? "right-0" : "left-0"} mt-2 w-44 rounded-xl border border-gray-200 bg-white shadow-lg`}
        >
          <p className="px-4 pt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {dictionary.navigation.languagesLabel}
          </p>
          <div className="py-2">
            {languageOptions.map((option) => {
              const isActive = option.value === locale;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleLocaleChange(option.value)}
                  className={`flex w-full items-center justify-between px-4 py-2 text-sm transition ${isActive
                      ? "text-[#F89100]"
                      : "text-gray-700 hover:bg-gray-50 hover:text-[#F89100]"
                    }`}
                  role="option"
                  aria-selected={isActive}
                >
                  <span>{option.label}</span>
                  {isActive && (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 010 1.42l-8 8a1 1 0 01-1.416 0l-4-4a1 1 0 111.416-1.42l3.295 3.296 7.295-7.296a1 1 0 011.41 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function LanguageSwitcher({ variant = "desktop", onSelect, align = "right" }: LanguageSwitcherProps) {
  return (
    <Suspense fallback={<LanguageSwitcherSkeleton variant={variant} />}>
      <LanguageSwitcherContent variant={variant} onSelect={onSelect} align={align} />
    </Suspense>
  );
}

